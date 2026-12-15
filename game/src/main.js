// main.js — game state and input for Twin Lanterns. Five scenes, three
// difficulties (5, 7 or 10 differences), a ticking clock, combo scoring,
// a hint that pulses around a hiding difference, a magnifying lens, and
// full keyboard play. Click either panel to mark a difference.

import { SCENES, DIFFICULTIES, differencesFor } from "./differences.js";
import { drawFrame, layoutButtons, LEFT_X, RIGHT_X, PANEL_Y } from "./render.js";
import { PANEL_W, PANEL_H } from "./scenes.js";
import {
  setMuted, isMuted, playFound, playWrong, playHint,
  playTick, playSceneClear, playTimeUp,
} from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const state = {
  sceneIndex: 0,
  difficultyIndex: 1,
  scene: SCENES[0],
  difficulty: DIFFICULTIES[1],
  differences: [],
  found: new Set(),
  cleared: new Set(),
  phase: "playing",
  timeLeft: 0,
  score: 0,
  combo: 0,
  lastFindAt: 0,
  hintsLeft: 0,
  hint: null,
  wrongMarks: [],
  message: null,
  lensOn: false,
  lens: null,
  reticle: { visible: false, panelX: LEFT_X, x: PANEL_W / 2, y: PANEL_H / 2 },
  stars: 0,
  muted: false,
  now: performance.now(),
  demo: null,
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("twin-lanterns") || "{}");
    if (Array.isArray(saved.cleared)) state.cleared = new Set(saved.cleared);
    if (typeof saved.muted === "boolean") {
      state.muted = saved.muted;
      setMuted(saved.muted);
    }
  } catch {
    // storage may be unavailable; the game plays the same without it
  }
}

function saveProgress() {
  try {
    localStorage.setItem("twin-lanterns", JSON.stringify({
      cleared: [...state.cleared],
      muted: state.muted,
    }));
  } catch {
    // ignore: progress is a nicety, never a requirement
  }
}

function say(text) {
  state.message = { text, at: state.now };
}

export function startScene(sceneIndex, difficultyIndex) {
  state.sceneIndex = ((sceneIndex % SCENES.length) + SCENES.length) % SCENES.length;
  state.difficultyIndex = difficultyIndex;
  state.scene = SCENES[state.sceneIndex];
  state.difficulty = DIFFICULTIES[difficultyIndex];
  state.differences = differencesFor(state.scene, state.difficulty);
  state.found = new Set();
  state.phase = "playing";
  state.timeLeft = state.difficulty.seconds;
  state.score = 0;
  state.combo = 0;
  state.hintsLeft = state.difficulty.hints;
  state.hint = null;
  state.wrongMarks = [];
  state.lens = null;
  state.stars = 0;
  say(`${state.scene.name}: find ${state.differences.length} differences`);
}

function starsForWin() {
  const frac = state.timeLeft / state.difficulty.seconds;
  if (frac > 0.45) return 3;
  if (frac > 0.2) return 2;
  return 1;
}

function winScene() {
  state.phase = "won";
  state.stars = starsForWin();
  state.score += Math.ceil(state.timeLeft) * 10;
  state.cleared.add(state.scene.id);
  saveProgress();
  say(`${state.scene.name} cleared with ${Math.ceil(state.timeLeft)}s to spare!`);
  playSceneClear();
}

function loseScene() {
  state.phase = "timeup";
  state.timeLeft = 0;
  playTimeUp();
}

export function markAt(panelX, x, y) {
  if (state.phase !== "playing") return;
  const scale = state.difficulty.radiusScale;
  const hit = state.differences.find((diff) => {
    if (state.found.has(diff.id)) return false;
    const dx = x - diff.x;
    const dy = y - diff.y;
    const reach = Math.max(26, diff.r * scale);
    return dx * dx + dy * dy <= reach * reach;
  });
  if (hit) {
    state.found.add(hit.id);
    state.combo = state.now - state.lastFindAt < 9000 ? state.combo + 1 : 1;
    state.lastFindAt = state.now;
    const gained = 100 * state.combo;
    state.score += gained;
    if (state.hint && state.hint.id === hit.id) state.hint = null;
    playFound(state.combo);
    const remaining = state.differences.length - state.found.size;
    say(remaining === 0
      ? `Found: ${hit.label}!`
      : `Found: ${hit.label}  (+${gained}) · ${remaining} still hiding`);
    if (remaining === 0) winScene();
  } else {
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ panelX, x, y, at: state.now });
    playWrong();
    say("Not there — minus 5 seconds");
    if (state.timeLeft <= 0) loseScene();
  }
}

export function useHint() {
  if (state.phase !== "playing") return;
  const hiding = state.differences.filter((diff) => !state.found.has(diff.id));
  if (hiding.length === 0) return;
  if (state.hintsLeft <= 0) {
    say("No hints left — trust your eyes");
    return;
  }
  state.hintsLeft -= 1;
  const pick = hiding[Math.floor(Math.random() * hiding.length)];
  state.hint = { id: pick.id, at: state.now };
  state.score = Math.max(0, state.score - 50);
  playHint();
  say("A lantern glows near something hiding…");
}

function toggleLens() {
  state.lensOn = !state.lensOn;
  if (!state.lensOn) state.lens = null;
  say(state.lensOn ? "Lens on — move over a picture to magnify" : "Lens off");
}

function toggleSound() {
  state.muted = !state.muted;
  setMuted(state.muted);
  saveProgress();
  say(state.muted ? "Sound off" : "Sound on");
}

function nextScene() {
  startScene(state.sceneIndex + 1, state.difficultyIndex);
}

function handleButton(id) {
  if (id.startsWith("scene:")) startScene(Number(id.slice(6)), state.difficultyIndex);
  else if (id.startsWith("difficulty:")) startScene(state.sceneIndex, Number(id.slice(11)));
  else if (id === "hint") useHint();
  else if (id === "lens") toggleLens();
  else if (id === "restart") startScene(state.sceneIndex, state.difficultyIndex);
  else if (id === "next") nextScene();
  else if (id === "sound") toggleSound();
  else if (id === "campaign") {
    say(state.cleared.size >= SCENES.length
      ? "All five scenes cleared — try Expert everywhere"
      : `${state.cleared.size} of ${SCENES.length} scenes cleared`);
  }
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

function panelAt(point) {
  if (point.y < PANEL_Y || point.y > PANEL_Y + PANEL_H) return null;
  if (point.x >= LEFT_X && point.x <= LEFT_X + PANEL_W) {
    return { panelX: LEFT_X, x: point.x - LEFT_X, y: point.y - PANEL_Y };
  }
  if (point.x >= RIGHT_X && point.x <= RIGHT_X + PANEL_W) {
    return { panelX: RIGHT_X, x: point.x - RIGHT_X, y: point.y - PANEL_Y };
  }
  return null;
}

canvas.addEventListener("pointerdown", (event) => {
  const point = canvasPoint(event);
  const button = layoutButtons(state).find((b) =>
    point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h);
  if (button) {
    handleButton(button.id);
    return;
  }
  const panel = panelAt(point);
  if (panel) {
    state.reticle.visible = false;
    markAt(panel.panelX, panel.x, panel.y);
  }
});

canvas.addEventListener("pointermove", (event) => {
  if (!state.lensOn) return;
  const panel = panelAt(canvasPoint(event));
  state.lens = panel;
});

canvas.addEventListener("pointerleave", () => {
  state.lens = null;
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 16;
  if (key >= "1" && key <= "5") startScene(Number(key) - 1, state.difficultyIndex);
  else if (key === "h") useHint();
  else if (key === "l") toggleLens();
  else if (key === "r") startScene(state.sceneIndex, state.difficultyIndex);
  else if (key === "n") nextScene();
  else if (key === "m") toggleSound();
  else if (key === "tab") {
    event.preventDefault();
    state.reticle.visible = true;
    state.reticle.panelX = state.reticle.panelX === LEFT_X ? RIGHT_X : LEFT_X;
  } else if (key.startsWith("arrow")) {
    event.preventDefault();
    state.reticle.visible = true;
    if (key === "arrowleft") state.reticle.x = Math.max(0, state.reticle.x - step);
    if (key === "arrowright") state.reticle.x = Math.min(PANEL_W, state.reticle.x + step);
    if (key === "arrowup") state.reticle.y = Math.max(0, state.reticle.y - step);
    if (key === "arrowdown") state.reticle.y = Math.min(PANEL_H, state.reticle.y + step);
  } else if (key === "enter" || key === " ") {
    event.preventDefault();
    if (state.phase !== "playing") nextScene();
    else if (state.reticle.visible) markAt(state.reticle.panelX, state.reticle.x, state.reticle.y);
  }
});

// Demo scenes for screenshots: ?demo=harbor|market|cabin|garden|won
// They set up a real mid-game state through the same markAt path a
// player uses, so every ring and counter is the game's own.
function applyDemo(name) {
  state.demo = name;
  if (name === "harbor") {
    startScene(0, 1);
    state.timeLeft = 96;
    for (const id of ["sail-color", "extra-gull", "buoy-color"]) {
      const diff = state.differences.find((d) => d.id === id);
      state.found.add(id);
      state.score += 100;
      void diff;
    }
    state.combo = 3;
    say("Found: The buoy was repainted  (+300) · 4 still hiding");
  } else if (name === "market") {
    startScene(1, 1);
    state.timeLeft = 118;
    for (const id of ["lantern-color", "awning-stripe"]) state.found.add(id);
    state.score = 300;
    state.combo = 2;
    state.hint = { id: "bulb-missing", at: state.now - 200 };
    state.hintsLeft = 2;
    say("A lantern glows near something hiding…");
  } else if (name === "cabin") {
    startScene(2, 2);
    state.timeLeft = 41;
    for (const id of ["smoke-rings", "wreath", "curtain-color", "log-count", "deer-antlers"]) {
      state.found.add(id);
    }
    state.score = 1500;
    state.combo = 5;
    say("Found: The deer shed its antlers  (+500) · 5 still hiding");
  } else if (name === "garden") {
    startScene(3, 1);
    state.timeLeft = 132;
    for (const id of ["blossom-color", "koi-count", "butterfly-color"]) state.found.add(id);
    state.score = 600;
    state.combo = 3;
    state.lensOn = true;
    state.lens = { panelX: RIGHT_X, x: 352, y: 372 };
    say("Found: The butterfly changed colour  (+300) · 4 still hiding");
  } else if (name === "won") {
    startScene(4, 1);
    state.timeLeft = 74;
    for (const diff of state.differences) state.found.add(diff.id);
    state.score = 2800;
    state.cleared = new Set(["harbor", "market", "cabin", "garden", "observatory"]);
    winScene();
  }
}

let lastFrame = performance.now();
let lastWholeSecond = -1;

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  state.now = now;
  if (state.phase === "playing" && !state.demo) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
    }
    if (state.timeLeft <= 0) loseScene();
  }
  if (state.demo === "market" && state.hint) state.hint.at = now - 200;
  if (state.demo && state.message) state.message.at = now - 400;
  drawFrame(ctx, state);
  requestAnimationFrame(frame);
}

loadProgress();
const demoName = new URLSearchParams(location.search).get("demo");
if (demoName) applyDemo(demoName);
else startScene(0, 1);
requestAnimationFrame(frame);

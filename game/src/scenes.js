// scenes.js — five hand-drawn vector scenes. Each painter draws the same
// picture for both panels; the right panel passes a Set of difference ids
// and the painter quietly changes exactly those details.

export const PANEL_W = 560;
export const PANEL_H = 460;

export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function triangle(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

function skyGradient(ctx, stops) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

function cloud(ctx, x, y, scale, fill) {
  circle(ctx, x - 26 * scale, y + 3 * scale, 15 * scale, fill);
  circle(ctx, x - 8 * scale, y - 7 * scale, 19 * scale, fill);
  circle(ctx, x + 14 * scale, y - 4 * scale, 17 * scale, fill);
  circle(ctx, x + 30 * scale, y + 4 * scale, 13 * scale, fill);
  ellipse(ctx, x, y + 8 * scale, 38 * scale, 10 * scale, fill);
}

function gull(ctx, x, y, scale, stroke) {
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = "round";
  ctx.stroke();
}

function pineTree(ctx, x, y, scale, dark, light) {
  rect(ctx, x - 3 * scale, y - 16 * scale, 6 * scale, 16 * scale, "#5a3d28");
  triangle(ctx, x - 24 * scale, y - 12 * scale, x + 24 * scale, y - 12 * scale, x, y - 52 * scale, dark);
  triangle(ctx, x - 19 * scale, y - 34 * scale, x + 19 * scale, y - 34 * scale, x, y - 70 * scale, light);
  triangle(ctx, x - 13 * scale, y - 54 * scale, x + 13 * scale, y - 54 * scale, x, y - 86 * scale, dark);
}

function hangingLantern(ctx, x, y, scale, body, glow) {
  line(ctx, x, y - 26 * scale, x, y - 12 * scale, "#2c2138", 2);
  ellipse(ctx, x, y, 15 * scale, 18 * scale, body);
  ellipse(ctx, x, y, 8 * scale, 17 * scale, glow);
  rect(ctx, x - 7 * scale, y - 20 * scale, 14 * scale, 5 * scale, "#3a2a1c");
  rect(ctx, x - 7 * scale, y + 15 * scale, 14 * scale, 5 * scale, "#3a2a1c");
  line(ctx, x, y + 20 * scale, x, y + 30 * scale, "#c8433c", 2.4 * scale);
}

function waveRow(ctx, y, offset, stroke, width) {
  ctx.beginPath();
  for (let x = -20; x <= PANEL_W + 20; x += 8) {
    const yy = y + Math.sin((x + offset) / 26) * 3.2;
    if (x === -20) ctx.moveTo(x, yy);
    else ctx.lineTo(x, yy);
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

function grassTufts(ctx, rand, baseY, count, colors) {
  for (let i = 0; i < count; i++) {
    const x = rand() * PANEL_W;
    const y = baseY + rand() * (PANEL_H - baseY - 8);
    const h = 7 + rand() * 9;
    const color = colors[Math.floor(rand() * colors.length)];
    line(ctx, x, y, x - 3, y - h, color, 1.8);
    line(ctx, x + 3, y, x + 3, y - h - 2, color, 1.8);
    line(ctx, x + 6, y, x + 9, y - h, color, 1.8);
  }
}

function starField(ctx, rand, count, maxY, color) {
  for (let i = 0; i < count; i++) {
    const x = rand() * PANEL_W;
    const y = rand() * maxY;
    const r = 0.8 + rand() * 1.7;
    circle(ctx, x, y, r, color);
  }
}

function catSilhouette(ctx, x, y, scale, fill, tailUp) {
  ellipse(ctx, x, y, 17 * scale, 11 * scale, fill);
  circle(ctx, x + 15 * scale, y - 9 * scale, 9 * scale, fill);
  triangle(ctx, x + 8 * scale, y - 15 * scale, x + 12 * scale, y - 24 * scale, x + 15 * scale, y - 14 * scale, fill);
  triangle(ctx, x + 16 * scale, y - 15 * scale, x + 21 * scale, y - 23 * scale, x + 23 * scale, y - 13 * scale, fill);
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(x - 15 * scale, y - 2 * scale);
    ctx.quadraticCurveTo(x - 30 * scale, y - 16 * scale, x - 24 * scale, y - 30 * scale);
  } else {
    ctx.moveTo(x - 15 * scale, y + 2 * scale);
    ctx.quadraticCurveTo(x - 32 * scale, y + 8 * scale, x - 38 * scale, y - 2 * scale);
  }
  ctx.strokeStyle = fill;
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, x + 18 * scale, y - 10 * scale, 1.6 * scale, "#ffd76e");
}

// ---------------------------------------------------------------- harbor
function paintHarborDawn(ctx, diff) {
  const rand = seededRandom(1103);
  skyGradient(ctx, [[0, "#2e3a67"], [0.42, "#7d5a8c"], [0.68, "#e88a5f"], [1, "#f7c873"]]);
  // sun (difference: sun-size)
  const sunR = diff.has("sun-size") ? 28 : 38;
  circle(ctx, 428, 128, sunR + 10, "rgba(255,205,120,0.22)");
  circle(ctx, 428, 128, sunR, "#ffd98a");
  cloud(ctx, 110, 66, 1.15, "rgba(255,214,190,0.85)");
  cloud(ctx, 300, 44, 0.85, "rgba(255,205,190,0.7)");
  cloud(ctx, 492, 60, 0.9, "rgba(255,220,200,0.75)");
  // distant headland
  ctx.beginPath();
  ctx.moveTo(0, 238);
  ctx.quadraticCurveTo(120, 178, 250, 226);
  ctx.quadraticCurveTo(360, 262, 560, 232);
  ctx.lineTo(560, 300);
  ctx.lineTo(0, 300);
  ctx.closePath();
  ctx.fillStyle = "#4a4470";
  ctx.fill();
  // sea
  const sea = ctx.createLinearGradient(0, 262, 0, PANEL_H);
  sea.addColorStop(0, "#e8956d");
  sea.addColorStop(0.25, "#7d6a9e");
  sea.addColorStop(1, "#2e4470");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 262, PANEL_W, PANEL_H - 262);
  // sun glitter path
  for (let i = 0; i < 34; i++) {
    const y = 270 + rand() * 150;
    const w = 8 + rand() * 26;
    const spread = 26 + (y - 262) * 0.32;
    const x = 428 - w / 2 + (rand() - 0.5) * spread;
    roundRect(ctx, x, y, w, 3, 2, "rgba(255,214,140,0.5)");
  }
  waveRow(ctx, 300, 10, "rgba(255,255,255,0.28)", 2);
  waveRow(ctx, 348, 70, "rgba(255,255,255,0.2)", 2);
  waveRow(ctx, 404, 30, "rgba(255,255,255,0.16)", 2);
  // gulls (difference: extra-gull)
  gull(ctx, 96, 118, 1, "#2c2c4a");
  gull(ctx, 150, 92, 0.8, "#2c2c4a");
  gull(ctx, 330, 104, 0.9, "#3a3358");
  if (diff.has("extra-gull")) gull(ctx, 238, 140, 0.85, "#2c2c4a");
  // lighthouse on the left rocks
  ctx.beginPath();
  ctx.moveTo(18, 330);
  ctx.quadraticCurveTo(70, 296, 128, 322);
  ctx.quadraticCurveTo(150, 340, 140, 356);
  ctx.lineTo(24, 356);
  ctx.closePath();
  ctx.fillStyle = "#3c3558";
  ctx.fill();
  triangle(ctx, 58, 318, 96, 318, 88, 196, "#f3ead8");
  triangle(ctx, 66, 318, 96, 318, 88, 196, "#e5d9c2");
  // lighthouse stripes (difference: lighthouse-stripe)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(58, 318);
  ctx.lineTo(96, 318);
  ctx.lineTo(88, 196);
  ctx.lineTo(66, 196);
  ctx.closePath();
  ctx.clip();
  rect(ctx, 54, 232, 48, 20, "#c8433c");
  if (!diff.has("lighthouse-stripe")) rect(ctx, 54, 278, 48, 20, "#c8433c");
  ctx.restore();
  rect(ctx, 62, 182, 30, 16, "#2c2c4a");
  // lamp (difference: lamp-lit)
  circle(ctx, 77, 190, 6, diff.has("lamp-lit") ? "#ffe9a3" : "#8d93ad");
  if (diff.has("lamp-lit")) circle(ctx, 77, 190, 13, "rgba(255,233,163,0.35)");
  triangle(ctx, 58, 182, 96, 182, 77, 162, "#c8433c");
  rect(ctx, 71, 296, 12, 22, "#2c2c4a");
  // big sailboat (difference: sail-color)
  const sail = diff.has("sail-color") ? "#2e8f86" : "#d94f3d";
  line(ctx, 268, 356, 268, 238, "#3a2a1c", 4);
  triangle(ctx, 272, 244, 272, 348, 330, 348, sail);
  triangle(ctx, 264, 256, 264, 348, 218, 348, "#f3ead8");
  ctx.beginPath();
  ctx.moveTo(206, 356);
  ctx.lineTo(344, 356);
  ctx.lineTo(322, 384);
  ctx.lineTo(228, 384);
  ctx.closePath();
  ctx.fillStyle = "#6e4526";
  ctx.fill();
  rect(ctx, 206, 350, 138, 8, "#8a5a33");
  // boat flag (difference: boat-flag)
  if (!diff.has("boat-flag")) triangle(ctx, 268, 238, 268, 254, 292, 246, "#ffd76e");
  // small boat right
  line(ctx, 462, 392, 462, 322, "#3a2a1c", 3);
  triangle(ctx, 466, 328, 466, 388, 502, 388, "#f3ead8");
  triangle(ctx, 458, 338, 458, 388, 428, 388, "#7d5a8c");
  ctx.beginPath();
  ctx.moveTo(420, 392);
  ctx.lineTo(512, 392);
  ctx.lineTo(496, 410);
  ctx.lineTo(434, 410);
  ctx.closePath();
  ctx.fillStyle = "#54406e";
  ctx.fill();
  // buoy (difference: buoy-color)
  const buoy = diff.has("buoy-color") ? "#2e8f86" : "#e8b23a";
  triangle(ctx, 158, 402, 182, 402, 170, 374, buoy);
  rect(ctx, 154, 402, 32, 8, "#c8433c");
  ellipse(ctx, 170, 416, 26, 5, "rgba(255,255,255,0.3)");
  // dock foreground with crates (difference: crate-count) and barrels
  rect(ctx, 0, 424, PANEL_W, 36, "#4a3421");
  for (let x = 8; x < PANEL_W; x += 46) rect(ctx, x, 424, 3, 36, "#38271a");
  rect(ctx, 356, 388, 40, 36, "#a9743f");
  rect(ctx, 356, 388, 40, 7, "#8a5a33");
  line(ctx, 356, 388, 396, 424, "#8a5a33", 3);
  line(ctx, 396, 388, 356, 424, "#8a5a33", 3);
  rect(ctx, 400, 396, 34, 28, "#b9824c");
  line(ctx, 400, 396, 434, 424, "#96683a", 3);
  if (!diff.has("crate-count")) {
    rect(ctx, 364, 356, 32, 32, "#c08b52");
    line(ctx, 364, 356, 396, 388, "#96683a", 3);
    line(ctx, 396, 356, 364, 388, "#96683a", 3);
  }
  // barrel (difference: barrel-color)
  const barrel = diff.has("barrel-color") ? "#7d5a8c" : "#2e6e8f";
  roundRect(ctx, 58, 388, 30, 36, 7, barrel);
  rect(ctx, 58, 398, 30, 4, "rgba(0,0,0,0.25)");
  rect(ctx, 58, 412, 30, 4, "rgba(0,0,0,0.25)");
  roundRect(ctx, 94, 394, 26, 30, 6, "#8a5a33");
  // coiled rope + starfish (difference: starfish)
  ctx.beginPath();
  ctx.arc(150, 438, 15, 0, Math.PI * 2);
  ctx.strokeStyle = "#d9b878";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(150, 438, 8, 0, Math.PI * 2);
  ctx.stroke();
  if (!diff.has("starfish")) {
    ctx.save();
    ctx.translate(508, 440);
    ctx.fillStyle = "#e88a5f";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 13 : 6;
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // harbor sign (difference: sign-text)
  rect(ctx, 238, 392, 6, 34, "#38271a");
  roundRect(ctx, 206, 368, 72, 26, 4, "#f3ead8");
  ctx.fillStyle = "#54406e";
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(diff.has("sign-text") ? "FERRY" : "FISH", 242, 386);
}

// ------------------------------------------------------------ night market
function paintNightMarket(ctx, diff) {
  const rand = seededRandom(2207);
  skyGradient(ctx, [[0, "#191233"], [0.55, "#33204f"], [1, "#57355e"]]);
  starField(ctx, rand, 70, 210, "rgba(255,240,200,0.8)");
  // moon (difference: moon-phase)
  circle(ctx, 486, 62, 26, "#f7e8bd");
  if (diff.has("moon-phase")) circle(ctx, 472, 54, 22, "#241640");
  else circle(ctx, 478, 56, 5, "#e8d5a0");
  // rooftops silhouette
  ctx.fillStyle = "#241640";
  ctx.beginPath();
  ctx.moveTo(0, 210);
  ctx.lineTo(70, 168);
  ctx.lineTo(150, 210);
  ctx.lineTo(230, 176);
  ctx.lineTo(320, 212);
  ctx.lineTo(410, 172);
  ctx.lineTo(500, 210);
  ctx.lineTo(560, 186);
  ctx.lineTo(560, 300);
  ctx.lineTo(0, 300);
  ctx.closePath();
  ctx.fill();
  // lit windows (difference: window-dark)
  const windows = [[52, 216], [118, 228], [262, 222], [352, 230], [452, 218], [508, 234]];
  windows.forEach(([x, y], i) => {
    const dark = diff.has("window-dark") && i === 3;
    rect(ctx, x, y, 16, 20, dark ? "#191233" : "#ffca7a");
    line(ctx, x + 8, y, x + 8, y + 20, "#241640", 2);
  });
  // string lights (difference: bulb-missing)
  ctx.beginPath();
  ctx.moveTo(-6, 96);
  ctx.quadraticCurveTo(280, 168, 566, 88);
  ctx.strokeStyle = "rgba(20,12,34,0.9)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  const bulbColors = ["#ffd76e", "#ff8a7a", "#8ad6c2", "#ffb3d9", "#a8c8ff"];
  for (let i = 0; i < 13; i++) {
    if (diff.has("bulb-missing") && i === 8) continue;
    const t = i / 12;
    const x = -6 + t * 572;
    const y = 96 + (168 - 96) * 2 * t * (1 - t) + (88 - 96) * t * t + 8;
    circle(ctx, x, y, 6.5, bulbColors[i % bulbColors.length]);
    circle(ctx, x, y, 11, "rgba(255,214,140,0.18)");
  }
  // ground
  rect(ctx, 0, 392, PANEL_W, 68, "#2c1c40");
  for (let i = 0; i < 30; i++) {
    ellipse(ctx, rand() * PANEL_W, 400 + rand() * 52, 16 + rand() * 22, 4, "rgba(255,190,140,0.10)");
  }
  // left stall with striped awning (difference: awning-stripe)
  rect(ctx, 36, 300, 168, 96, "#4a2c3a");
  rect(ctx, 48, 318, 144, 60, "#5e3747");
  for (let i = 0; i < 6; i++) {
    const stripe = i % 2 === 0 ? "#c8433c" : "#f3ead8";
    const changed = diff.has("awning-stripe") && i === 2;
    ctx.beginPath();
    ctx.moveTo(28 + i * 31, 300);
    ctx.lineTo(59 + i * 31, 300);
    ctx.lineTo(52 + i * 31, 262);
    ctx.lineTo(38 + i * 31, 262);
    ctx.closePath();
    ctx.fillStyle = changed ? "#2e8f86" : stripe;
    ctx.fill();
  }
  // bowls on the counter (difference: bowl-count)
  const bowls = diff.has("bowl-count") ? 3 : 4;
  for (let i = 0; i < bowls; i++) {
    const x = 70 + i * 38;
    ctx.beginPath();
    ctx.arc(x, 352, 15, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = ["#e8b23a", "#8ad6c2", "#ff8a7a", "#a8c8ff"][i];
    ctx.fill();
    ellipse(ctx, x, 352, 15, 4, "#f3ead8");
  }
  // steam curls
  for (const x of [82, 120, 158]) {
    ctx.beginPath();
    ctx.moveTo(x, 338);
    ctx.quadraticCurveTo(x - 6, 326, x, 314);
    ctx.quadraticCurveTo(x + 6, 304, x, 294);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }
  // right stall, lantern shop (difference: lantern-color)
  rect(ctx, 356, 300, 168, 96, "#2c3a52");
  rect(ctx, 368, 318, 144, 60, "#37496a");
  triangle(ctx, 346, 302, 534, 302, 440, 252, "#1d2c44");
  triangle(ctx, 346, 302, 440, 252, 440, 302, "#26395a");
  hangingLantern(ctx, 392, 338, 0.95, "#e86a4e", "#ffb37a");
  hangingLantern(ctx, 440, 346, 1.1, diff.has("lantern-color") ? "#2e8f86" : "#e8b23a", "#ffe9a3");
  hangingLantern(ctx, 488, 338, 0.95, "#c85a8c", "#ffb3d9");
  // sign (difference: sign-open)
  roundRect(ctx, 388, 386, 76, 24, 4, "#191233");
  ctx.fillStyle = "#ffd76e";
  ctx.font = "bold 14px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(diff.has("sign-open") ? "CLOSED" : "OPEN", 426, 403);
  // centre lantern pole + big lanterns
  rect(ctx, 276, 210, 7, 196, "#191233");
  line(ctx, 214, 222, 346, 222, "#191233", 5);
  hangingLantern(ctx, 232, 252, 1.15, "#c8433c", "#ffb37a");
  hangingLantern(ctx, 328, 252, 1.15, "#e86a4e", "#ffd76e");
  // crates and jars between stalls (difference: jar-count)
  rect(ctx, 222, 366, 38, 30, "#6e4526");
  line(ctx, 222, 366, 260, 396, "#54331c", 3);
  line(ctx, 260, 366, 222, 396, "#54331c", 3);
  const jars = diff.has("jar-count") ? 2 : 3;
  for (let i = 0; i < jars; i++) {
    roundRect(ctx, 268 + i * 26, 368, 20, 28, 6, ["#8ad6c2", "#e8b23a", "#ff8a7a"][i]);
    rect(ctx, 271 + i * 26, 362, 14, 7, "#38271a");
  }
  // cat on the left stall roof (difference: cat-tail)
  catSilhouette(ctx, 88, 252, 0.95, "#191233", !diff.has("cat-tail"));
  // umbrella right foreground (difference: umbrella-dots)
  ctx.beginPath();
  ctx.arc(500, 430, 52, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = "#7d3a5e";
  ctx.fill();
  if (!diff.has("umbrella-dots")) {
    for (const [x, y] of [[472, 406], [500, 394], [528, 408], [486, 420], [516, 422]]) {
      circle(ctx, x, y, 5, "#ffb3d9");
    }
  }
  line(ctx, 500, 430, 500, 458, "#191233", 4);
  // paper fan left foreground (difference: fan-color)
  ctx.beginPath();
  ctx.moveTo(66, 452);
  ctx.arc(66, 452, 40, Math.PI * 1.15, Math.PI * 1.85);
  ctx.closePath();
  ctx.fillStyle = diff.has("fan-color") ? "#8ad6c2" : "#ffb3d9";
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (1.2 + i * 0.15);
    line(ctx, 66, 452, 66 + Math.cos(a) * 40, 452 + Math.sin(a) * 40, "rgba(90,40,70,0.5)", 1.6);
  }
}

// ----------------------------------------------------------- mountain cabin
function paintMountainCabin(ctx, diff) {
  const rand = seededRandom(3301);
  skyGradient(ctx, [[0, "#8fb8dd"], [0.5, "#cfe3f2"], [1, "#f2e8d5"]]);
  cloud(ctx, 96, 58, 1, "rgba(255,255,255,0.95)");
  cloud(ctx, 452, 44, 0.85, "rgba(255,255,255,0.9)");
  cloud(ctx, 300, 84, 0.7, "rgba(255,255,255,0.8)");
  // peaks with snow caps (difference: snow-cap)
  triangle(ctx, -30, 300, 150, 96, 300, 300, "#6e84a8");
  triangle(ctx, 180, 300, 370, 76, 540, 300, "#7d94b8");
  triangle(ctx, 104, 150, 150, 96, 196, 150, "#ffffff");
  if (!diff.has("snow-cap")) triangle(ctx, 318, 132, 370, 76, 422, 132, "#ffffff");
  else triangle(ctx, 318, 132, 370, 76, 422, 132, "#7d94b8");
  triangle(ctx, 420, 300, 520, 160, 600, 300, "#5e769e");
  // snowy ground
  ctx.beginPath();
  ctx.moveTo(0, 318);
  ctx.quadraticCurveTo(280, 288, 560, 322);
  ctx.lineTo(560, 460);
  ctx.lineTo(0, 460);
  ctx.closePath();
  ctx.fillStyle = "#eef4fa";
  ctx.fill();
  // pine forest edges
  pineTree(ctx, 34, 356, 1.25, "#2e5e4e", "#3a7a62");
  pineTree(ctx, 78, 376, 1.5, "#27503f", "#33705a");
  pineTree(ctx, 532, 366, 1.35, "#2e5e4e", "#3a7a62");
  pineTree(ctx, 140, 340, 0.9, "#33705a", "#418a6e");
  // cabin
  rect(ctx, 196, 300, 178, 104, "#8a5a33");
  for (let y = 314; y < 404; y += 15) rect(ctx, 196, y, 178, 3, "#6e4526");
  triangle(ctx, 178, 304, 392, 304, 285, 226, "#5e3a24");
  triangle(ctx, 196, 296, 374, 296, 285, 226, "#f4f9fd");
  // chimney + smoke rings (difference: smoke-rings)
  rect(ctx, 332, 232, 24, 44, "#7a6a72");
  rect(ctx, 328, 226, 32, 10, "#5e5258");
  const rings = diff.has("smoke-rings") ? 2 : 3;
  for (let i = 0; i < rings; i++) {
    ctx.beginPath();
    ctx.arc(344 + i * 10, 208 - i * 26, 9 + i * 4, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  // door + wreath (difference: wreath)
  roundRect(ctx, 262, 332, 44, 72, 6, "#4a3421");
  circle(ctx, 296, 370, 3.5, "#e8b23a");
  if (!diff.has("wreath")) {
    ctx.beginPath();
    ctx.arc(284, 352, 11, 0, Math.PI * 2);
    ctx.strokeStyle = "#2e7a52";
    ctx.lineWidth = 6;
    ctx.stroke();
    circle(ctx, 276, 344, 3, "#c8433c");
    circle(ctx, 292, 346, 3, "#c8433c");
    circle(ctx, 284, 362, 3, "#c8433c");
  }
  // windows with curtains (difference: curtain-color)
  const curtain = diff.has("curtain-color") ? "#2e8f86" : "#c8433c";
  for (const wx of [214, 324]) {
    rect(ctx, wx, 326, 36, 36, "#ffe9a3");
    triangle(ctx, wx, 326, wx + 15, 326, wx, 362, curtain);
    triangle(ctx, wx + 36, 326, wx + 21, 326, wx + 36, 362, curtain);
    rect(ctx, wx - 3, 323, 42, 5, "#5e3a24");
    rect(ctx, wx - 3, 360, 42, 5, "#5e3a24");
  }
  // icicles (difference: icicle-count)
  const icicles = diff.has("icicle-count") ? 4 : 6;
  for (let i = 0; i < icicles; i++) {
    const x = 196 + i * 34;
    triangle(ctx, x, 302, x + 9, 302, x + 4.5, 322 + (i % 3) * 5, "rgba(190,225,245,0.95)");
  }
  // woodpile (difference: log-count)
  const logRows = diff.has("log-count") ? [4, 3] : [4, 3, 2];
  logRows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const x = 404 + i * 24 + row * 12;
      const y = 392 - row * 22;
      circle(ctx, x, y, 11, "#a9743f");
      circle(ctx, x, y, 6.5, "#d9b878");
      circle(ctx, x, y, 2.6, "#a9743f");
    }
  });
  // frozen pond with crack (difference: pond-crack)
  ellipse(ctx, 118, 424, 92, 26, "#bcdcf2");
  ellipse(ctx, 118, 420, 80, 20, "#d4ecfa");
  if (!diff.has("pond-crack")) {
    line(ctx, 62, 424, 104, 414, "#7fb2d9", 2.2);
    line(ctx, 104, 414, 138, 426, "#7fb2d9", 2.2);
    line(ctx, 104, 414, 118, 402, "#7fb2d9", 1.8);
  }
  // deer at the treeline (difference: deer-antlers)
  ellipse(ctx, 452, 330, 24, 14, "#a9743f");
  line(ctx, 470, 322, 482, 302, "#a9743f", 8);
  ellipse(ctx, 488, 298, 11, 8, "#b9824c");
  line(ctx, 436, 340, 432, 362, "#8a5a33", 5);
  line(ctx, 448, 342, 448, 364, "#8a5a33", 5);
  line(ctx, 464, 342, 468, 364, "#8a5a33", 5);
  if (!diff.has("deer-antlers")) {
    line(ctx, 484, 292, 476, 272, "#6e4526", 3);
    line(ctx, 480, 282, 468, 276, "#6e4526", 2.4);
    line(ctx, 492, 292, 498, 272, "#6e4526", 3);
    line(ctx, 496, 282, 508, 276, "#6e4526", 2.4);
  }
  circle(ctx, 492, 296, 2, "#2c2138");
  // birdhouse on a post (difference: birdhouse-color)
  rect(ctx, 158, 356, 6, 52, "#5e3a24");
  roundRect(ctx, 140, 322, 42, 36, 4, diff.has("birdhouse-color") ? "#c85a8c" : "#2e8f86");
  triangle(ctx, 134, 324, 188, 324, 161, 300, "#5e3a24");
  circle(ctx, 161, 338, 7, "#2c2138");
  line(ctx, 152, 352, 170, 352, "#5e3a24", 3);
  // path stones (difference: path-stone)
  const stones = [[284, 418], [276, 434], [290, 448]];
  stones.forEach(([x, y], i) => {
    if (diff.has("path-stone") && i === 1) return;
    ellipse(ctx, x, y, 17, 7, "#b8c4d4");
  });
  // snowman (difference: snowman-scarf)
  circle(ctx, 512, 428, 20, "#ffffff");
  circle(ctx, 512, 398, 14, "#ffffff");
  circle(ctx, 507, 395, 2, "#2c2138");
  circle(ctx, 517, 395, 2, "#2c2138");
  triangle(ctx, 512, 398, 512, 403, 526, 401, "#e88a3a");
  if (!diff.has("snowman-scarf")) {
    rect(ctx, 498, 408, 28, 7, "#c8433c");
    rect(ctx, 518, 412, 8, 18, "#c8433c");
  }
  line(ctx, 494, 424, 472, 408, "#6e4526", 3.4);
  line(ctx, 530, 424, 550, 410, "#6e4526", 3.4);
  // falling snow specks, identical on both panels
  for (let i = 0; i < 46; i++) {
    circle(ctx, rand() * PANEL_W, rand() * 330, 1.6 + rand() * 1.8, "rgba(255,255,255,0.75)");
  }
}

// ----------------------------------------------------------- garden teahouse
function paintGardenTeahouse(ctx, diff) {
  const rand = seededRandom(4411);
  skyGradient(ctx, [[0, "#a8d8c8"], [0.5, "#d8ecd2"], [1, "#f2ecd2"]]);
  cloud(ctx, 120, 52, 0.95, "rgba(255,255,255,0.9)");
  cloud(ctx, 440, 66, 0.8, "rgba(255,255,255,0.85)");
  // bamboo grove backdrop
  for (let x = 14; x < PANEL_W; x += 34) {
    const h = 190 + ((x * 37) % 60);
    rect(ctx, x, 300 - h, 9, h, x % 68 === 14 ? "#5e9e6e" : "#6eb27e");
    for (let y = 300 - h + 34; y < 296; y += 42) rect(ctx, x, y, 9, 4, "#4a8560");
    ellipse(ctx, x + 16, 300 - h + 12, 20, 8, "rgba(94,158,110,0.8)");
  }
  // ground
  ctx.beginPath();
  ctx.moveTo(0, 316);
  ctx.quadraticCurveTo(280, 292, 560, 320);
  ctx.lineTo(560, 460);
  ctx.lineTo(0, 460);
  ctx.closePath();
  ctx.fillStyle = "#7ab87e";
  ctx.fill();
  grassTufts(ctx, rand, 360, 42, ["#5e9e6e", "#8ac88e", "#4a8560"]);
  // tea house
  rect(ctx, 330, 252, 168, 104, "#f2e4c8");
  for (let x = 346; x < 498; x += 26) rect(ctx, x, 252, 3, 104, "#d9c49c");
  ctx.beginPath();
  ctx.moveTo(312, 256);
  ctx.quadraticCurveTo(414, 196, 516, 256);
  ctx.quadraticCurveTo(414, 232, 312, 256);
  ctx.closePath();
  ctx.fillStyle = "#4a5e52";
  ctx.fill();
  line(ctx, 414, 218, 414, 208, "#4a5e52", 6);
  circle(ctx, 414, 204, 6, "#c8433c");
  // sliding door (difference: door-open)
  if (diff.has("door-open")) {
    rect(ctx, 388, 282, 52, 74, "#3a2c22");
    rect(ctx, 388, 282, 20, 74, "#e8d5ae");
  } else {
    rect(ctx, 388, 282, 52, 74, "#e8d5ae");
    line(ctx, 414, 282, 414, 356, "#b89a6e", 3);
  }
  rect(ctx, 384, 278, 60, 6, "#6e5238");
  // round window (difference: window-shape)
  if (diff.has("window-shape")) {
    roundRect(ctx, 452, 282, 34, 34, 4, "#ffe9a3");
    line(ctx, 469, 282, 469, 316, "#6e5238", 3);
  } else {
    circle(ctx, 469, 299, 18, "#ffe9a3");
    ctx.beginPath();
    ctx.arc(469, 299, 18, 0, Math.PI * 2);
    ctx.strokeStyle = "#6e5238";
    ctx.lineWidth = 4;
    ctx.stroke();
    line(ctx, 451, 299, 487, 299, "#6e5238", 3);
  }
  // cherry tree left (difference: blossom-color)
  ctx.beginPath();
  ctx.moveTo(96, 356);
  ctx.quadraticCurveTo(88, 286, 116, 238);
  ctx.lineWidth = 15;
  ctx.strokeStyle = "#5e4232";
  ctx.lineCap = "round";
  ctx.stroke();
  line(ctx, 108, 262, 62, 216, "#5e4232", 8);
  line(ctx, 112, 252, 166, 214, "#5e4232", 8);
  const blossom = diff.has("blossom-color") ? "#c8a8e8" : "#f4b8cc";
  const blossomLight = diff.has("blossom-color") ? "#e0ccf4" : "#fad4e0";
  for (const [x, y, r] of [[66, 196, 42], [124, 168, 50], [182, 198, 42], [100, 222, 38], [156, 228, 34]]) {
    circle(ctx, x, y, r, blossom);
    circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.55, blossomLight);
  }
  // falling petals
  for (let i = 0; i < 22; i++) {
    ellipse(ctx, 40 + rand() * 240, 210 + rand() * 190, 4.5, 2.8, "rgba(244,184,204,0.85)");
  }
  // pond with koi (difference: koi-count, koi-color)
  ellipse(ctx, 196, 414, 150, 38, "#7fc4c8");
  ellipse(ctx, 196, 410, 134, 31, "#9ad6d4");
  const koi = [[128, 412], [196, 424], [258, 408], [168, 398]];
  const koiShown = diff.has("koi-count") ? 3 : 4;
  koi.slice(0, koiShown).forEach(([x, y], i) => {
    const body = i === 1 && diff.has("koi-color") ? "#2c3a52" : "#e86a3a";
    ellipse(ctx, x, y, 17, 7, body);
    triangle(ctx, x - 16, y, x - 27, y - 7, x - 27, y + 7, body);
    circle(ctx, x + 6, y - 2, 3.4, "#ffffff");
    circle(ctx, x + 11, y - 1, 1.6, "#2c2138");
  });
  // lily pads (difference: lily-flower)
  ellipse(ctx, 92, 398, 20, 8, "#4a9e6e");
  ellipse(ctx, 300, 428, 23, 9, "#4a9e6e");
  if (!diff.has("lily-flower")) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ellipse(ctx, 300 + Math.cos(a) * 6, 424 + Math.sin(a) * 3.4, 6, 4, "#f4b8cc");
    }
    circle(ctx, 300, 424, 3.4, "#ffd76e");
  }
  // arched bridge (difference: bridge-rail)
  ctx.beginPath();
  ctx.moveTo(330, 420);
  ctx.quadraticCurveTo(414, 368, 498, 420);
  ctx.lineWidth = 13;
  ctx.strokeStyle = "#b84a3c";
  ctx.stroke();
  if (!diff.has("bridge-rail")) {
    ctx.beginPath();
    ctx.moveTo(330, 402);
    ctx.quadraticCurveTo(414, 350, 498, 402);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#c85a4a";
    ctx.stroke();
    for (const t of [0.12, 0.32, 0.5, 0.68, 0.88]) {
      const x = 330 + t * 168;
      const y = 420 - Math.sin(t * Math.PI) * 34;
      line(ctx, x, y - 4, x, y - 20, "#c85a4a", 4);
    }
  }
  // stone lantern (difference: lantern-lit)
  rect(ctx, 508, 392, 10, 34, "#8d93a0");
  roundRect(ctx, 494, 362, 38, 30, 5, "#a8aeb8");
  rect(ctx, 502, 370, 22, 14, diff.has("lantern-lit") ? "#ffe9a3" : "#5e6470");
  triangle(ctx, 488, 364, 538, 364, 513, 342, "#7d8494");
  circle(ctx, 513, 338, 5, "#7d8494");
  // tea set on a low table (difference: cup-count)
  rect(ctx, 222, 344, 84, 8, "#6e4526");
  rect(ctx, 230, 352, 7, 20, "#54331c");
  rect(ctx, 291, 352, 7, 20, "#54331c");
  ellipse(ctx, 252, 334, 17, 12, "#3a5e6e");
  triangle(ctx, 236, 332, 222, 326, 237, 340, "#3a5e6e");
  ctx.beginPath();
  ctx.arc(272, 332, 9, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = "#3a5e6e";
  ctx.lineWidth = 4;
  ctx.stroke();
  circle(ctx, 252, 321, 4.5, "#2c4854");
  const cups = diff.has("cup-count") ? 1 : 2;
  for (let i = 0; i < cups; i++) {
    const x = 282 + i * 20;
    ctx.beginPath();
    ctx.arc(x, 340, 8, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = "#f3ead8";
    ctx.fill();
  }
  // butterfly (difference: butterfly-color)
  const wing = diff.has("butterfly-color") ? "#7ab8e8" : "#e88ab8";
  ellipse(ctx, 238, 168, 13, 9, wing);
  ellipse(ctx, 264, 168, 13, 9, wing);
  ellipse(ctx, 242, 182, 10, 7, wing);
  ellipse(ctx, 260, 182, 10, 7, wing);
  ellipse(ctx, 251, 176, 3.4, 12, "#3a2c42");
  line(ctx, 251, 165, 242, 152, "#3a2c42", 1.8);
  line(ctx, 251, 165, 260, 152, "#3a2c42", 1.8);
  // sleeping cat by the pond (difference: cat-spot)
  catSilhouette(ctx, 392, 446, 1, "#e8e0d0", false);
  if (!diff.has("cat-spot")) ellipse(ctx, 384, 440, 9, 6, "#c88a5a");
  // stepping stones (difference: stone-count)
  const stones = [[356, 448], [322, 438], [292, 446]];
  stones.forEach(([x, y], i) => {
    if (diff.has("stone-count") && i === 1) return;
    ellipse(ctx, x, y, 16, 6.5, "#b8c4b4");
  });
}

// -------------------------------------------------------------- observatory
function paintObservatory(ctx, diff) {
  const rand = seededRandom(5519);
  skyGradient(ctx, [[0, "#141a38"], [0.6, "#26305c"], [1, "#3a3a68"]]);
  // arched window with night sky
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(176, 300);
  ctx.lineTo(176, 150);
  ctx.quadraticCurveTo(280, 40, 384, 150);
  ctx.lineTo(384, 300);
  ctx.closePath();
  ctx.clip();
  rect(ctx, 170, 36, 220, 270, "#0e1430");
  starField(ctx, rand, 90, 300, "rgba(255,244,210,0.9)");
  // crescent moon (difference: moon-flip)
  circle(ctx, 330, 104, 24, "#f7e8bd");
  circle(ctx, diff.has("moon-flip") ? 344 : 316, 96, 20, "#0e1430");
  // constellation (difference: extra-star)
  const stars = [[216, 110], [244, 84], [276, 102], [296, 140], [258, 156]];
  ctx.beginPath();
  stars.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = "rgba(168,200,255,0.55)";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  for (const [x, y] of stars) circle(ctx, x, y, 3.4, "#fff4d2");
  if (diff.has("extra-star")) circle(ctx, 232, 196, 4.2, "#fff4d2");
  // comet (difference: comet)
  if (!diff.has("comet")) {
    line(ctx, 196, 196, 238, 168, "rgba(168,216,255,0.8)", 3.4);
    line(ctx, 196, 204, 232, 176, "rgba(168,216,255,0.45)", 2.2);
    circle(ctx, 242, 166, 5, "#dff2ff");
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(176, 300);
  ctx.lineTo(176, 150);
  ctx.quadraticCurveTo(280, 40, 384, 150);
  ctx.lineTo(384, 300);
  ctx.strokeStyle = "#8a6a42";
  ctx.lineWidth = 9;
  ctx.stroke();
  line(ctx, 280, 62, 280, 300, "#8a6a42", 6);
  line(ctx, 176, 212, 384, 212, "#8a6a42", 6);
  // floor
  rect(ctx, 0, 392, PANEL_W, 68, "#2c2444");
  for (let x = 0; x < PANEL_W; x += 56) line(ctx, x, 392, x - 18, 460, "#241c38", 3);
  ellipse(ctx, 280, 432, 150, 20, "#4a3560");
  ellipse(ctx, 280, 432, 118, 14, "#5e4474");
  // bookshelves both sides (difference: book-color, book-gap)
  const palette = ["#c8433c", "#2e8f86", "#e8b23a", "#7d5a8c", "#3a6ea8", "#c86a3a"];
  for (const shelfX of [18, 404]) {
    rect(ctx, shelfX, 120, 138, 276, "#4a3421");
    for (let shelf = 0; shelf < 3; shelf++) {
      const baseY = 196 + shelf * 88;
      rect(ctx, shelfX + 6, baseY, 126, 8, "#6e4526");
      let bx = shelfX + 12;
      let index = 0;
      while (bx < shelfX + 118) {
        const bw = 13 + ((bx * 7 + shelf * 13) % 9);
        const bh = 52 + ((bx * 11 + shelf * 7) % 20);
        const isGap = diff.has("book-gap") && shelfX === 404 && shelf === 1 && index === 3;
        const isRecolored = diff.has("book-color") && shelfX === 18 && shelf === 0 && index === 2;
        if (!isGap) {
          rect(ctx, bx, baseY - bh, bw, bh, isRecolored ? "#e8e0d0" : palette[(index + shelf * 2) % palette.length]);
          rect(ctx, bx + 2, baseY - bh + 8, bw - 4, 3, "rgba(255,235,200,0.7)");
        }
        bx += bw + 3;
        index++;
      }
    }
  }
  // telescope (difference: telescope-angle)
  const tilt = diff.has("telescope-angle") ? -0.32 : -0.62;
  ctx.save();
  ctx.translate(280, 330);
  ctx.rotate(tilt);
  roundRect(ctx, -16, -118, 32, 118, 9, "#b8863a");
  roundRect(ctx, -20, -132, 40, 22, 7, "#8a6228");
  roundRect(ctx, -11, -66, 22, 16, 5, "#8a6228");
  circle(ctx, 0, -121, 11, "#a8d8f2");
  ctx.restore();
  line(ctx, 280, 336, 238, 404, "#5e4232", 7);
  line(ctx, 280, 336, 322, 404, "#5e4232", 7);
  line(ctx, 280, 336, 280, 408, "#6e5238", 7);
  circle(ctx, 280, 332, 10, "#8a6228");
  // globe (difference: globe-land)
  line(ctx, 128, 404, 128, 372, "#5e4232", 6);
  ellipse(ctx, 128, 408, 26, 6, "#5e4232");
  circle(ctx, 128, 338, 34, "#3a7ab8");
  ellipse(ctx, 114, 326, 15, 10, "#5ea86e");
  ellipse(ctx, 142, 352, 13, 9, "#5ea86e");
  if (!diff.has("globe-land")) ellipse(ctx, 136, 318, 9, 6, "#7ab87e");
  ctx.beginPath();
  ctx.arc(128, 338, 34, 0, Math.PI * 2);
  ctx.strokeStyle = "#b8863a";
  ctx.lineWidth = 3;
  ctx.stroke();
  // candles (difference: candle-count)
  const candles = diff.has("candle-count") ? 2 : 3;
  for (let i = 0; i < candles; i++) {
    const x = 428 + i * 30;
    const h = 34 + (i % 2) * 14;
    rect(ctx, x, 404 - h, 13, h, "#f2e4c8");
    ellipse(ctx, x + 6.5, 396 - h, 5, 9, "#ffb347");
    ellipse(ctx, x + 6.5, 398 - h, 2.6, 5, "#ffe9a3");
    circle(ctx, x + 6.5, 396 - h, 15, "rgba(255,180,90,0.16)");
  }
  rect(ctx, 420, 404, 96, 7, "#6e4526");
  // wall clock (difference: clock-time)
  circle(ctx, 87, 74, 34, "#f2e4c8");
  ctx.beginPath();
  ctx.arc(87, 74, 34, 0, Math.PI * 2);
  ctx.strokeStyle = "#8a6228";
  ctx.lineWidth = 6;
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 87 + Math.cos(a) * 26, 74 + Math.sin(a) * 26, 87 + Math.cos(a) * 30, 74 + Math.sin(a) * 30, "#5e4232", 2.4);
  }
  const hourAngle = diff.has("clock-time") ? -Math.PI / 2 + 5.2 : -Math.PI / 2 + 2.6;
  line(ctx, 87, 74, 87 + Math.cos(hourAngle) * 17, 74 + Math.sin(hourAngle) * 17, "#2c2444", 4.4);
  line(ctx, 87, 74, 87 + Math.cos(-Math.PI / 2 + 0.5) * 25, 74 + Math.sin(-Math.PI / 2 + 0.5) * 25, "#2c2444", 3);
  circle(ctx, 87, 74, 3.6, "#c8433c");
  // gears top right (difference: gear-count)
  const gear = (x, y, r, teeth, fill) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = fill;
    for (let i = 0; i < teeth; i++) {
      ctx.save();
      ctx.rotate((i / teeth) * Math.PI * 2);
      ctx.fillRect(-4, -r - 7, 8, 12);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = "#26305c";
    ctx.fill();
    ctx.restore();
  };
  gear(466, 66, 26, 9, "#b8863a");
  gear(514, 96, 18, 8, "#8a9ab8");
  if (!diff.has("gear-count")) gear(424, 100, 15, 8, "#c86a3a");
  // sleeping cat on the rug (difference: cat-bell)
  catSilhouette(ctx, 196, 438, 1.05, "#3a3358", false);
  if (!diff.has("cat-bell")) circle(ctx, 210, 430, 4.4, "#ffd76e");
  // open star atlas on a stand (difference: atlas-star)
  triangle(ctx, 330, 408, 366, 408, 348, 372, "#5e4232");
  ctx.beginPath();
  ctx.moveTo(348, 344);
  ctx.quadraticCurveTo(326, 334, 306, 342);
  ctx.lineTo(306, 374);
  ctx.quadraticCurveTo(326, 366, 348, 376);
  ctx.quadraticCurveTo(370, 366, 390, 374);
  ctx.lineTo(390, 342);
  ctx.quadraticCurveTo(370, 334, 348, 344);
  ctx.closePath();
  ctx.fillStyle = "#f2e4c8";
  ctx.fill();
  line(ctx, 348, 344, 348, 376, "#d9c49c", 2.4);
  for (const [x, y] of [[320, 350], [334, 360], [366, 352], [378, 362]]) {
    circle(ctx, x, y, 2.6, "#7d5a8c");
  }
  if (diff.has("atlas-star")) circle(ctx, 348, 356, 4, "#c8433c");
}

export const SCENE_PAINTERS = {
  harbor: paintHarborDawn,
  market: paintNightMarket,
  cabin: paintMountainCabin,
  garden: paintGardenTeahouse,
  observatory: paintObservatory,
};

export function paintScene(ctx, sceneId, diffIds) {
  const painter = SCENE_PAINTERS[sceneId];
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();
  painter(ctx, diffIds);
  ctx.restore();
}

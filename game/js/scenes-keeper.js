// Scenes 3 and 6: inside the lighthouse, and the storm night finale.
import { skyGradient, stars, moon, lantern, stringLights, gull, crate, barrel,
  flag, boat, lighthouse, cat, keeper, waves, planks, roundRect, INK } from "./props.js";

function books(ctx, x, y, colours) {
  let bx = x;
  colours.forEach((colour, i) => {
    const w = 15 + (i % 3) * 3, h = 44 + (i % 4) * 5;
    ctx.fillStyle = colour; ctx.fillRect(bx, y - h, w, h);
    ctx.strokeStyle = "rgba(16,24,46,0.7)"; ctx.lineWidth = 1.6; ctx.strokeRect(bx, y - h, w, h);
    ctx.fillStyle = "rgba(255,233,168,0.9)"; ctx.fillRect(bx + 2, y - h + 7, w - 4, 3.5);
    bx += w + 2.5;
  });
}
function shelfBottles(ctx, x, y, colours, skip = -1) {
  colours.forEach((colour, i) => {
    if (i === skip) return;
    const bx = x + i * 30;
    ctx.fillStyle = colour;
    roundRect(ctx, bx - 10, y - 38, 20, 38, 6); ctx.fill();
    ctx.fillRect(bx - 4, y - 52, 8, 16);
    ctx.strokeStyle = "rgba(16,24,46,0.7)"; ctx.lineWidth = 1.6;
    roundRect(ctx, bx - 10, y - 38, 20, 38, 6); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.fillRect(bx - 6, y - 32, 4, 24);
  });
}

export const lighthouseInterior = {
  id: "interior", name: "3 · INSIDE THE LIGHT", time: 150, mood: "smug",
  line: "Mara locks the door. Sable has never needed a door.",
  diffs: [
    { id: "clock", x: 512, y: 104, r: 34, label: "the wall clock lost an hour" },
    { id: "book", x: 128, y: 196, r: 34, label: "one logbook turned violet" },
    { id: "bottle", x: 452, y: 216, r: 34, label: "a bottle is missing" },
    { id: "windowmoon", x: 300, y: 118, r: 38, label: "the moon through the window changed" },
    { id: "mapx", x: 300, y: 356, r: 36, alt: { x: 348, y: 336 }, label: "the treasure X moved" },
    { id: "rug", x: 300, y: 452, r: 38, label: "the rug stripe turned teal" },
    { id: "kettle", x: 92, y: 356, r: 34, label: "the kettle turned red" },
    { id: "picture", x: 96, y: 104, r: 34, label: "the painted sail turned gold" },
    { id: "lamp", x: 512, y: 300, r: 32, label: "the wall lantern went dark" },
    { id: "mouse", x: 472, y: 452, r: 30, label: "a mouse moved in" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#3a2f4a"], [0.6, "#4a3654"], [1, "#33263f"]]);
    // curved stone wall
    ctx.strokeStyle = "rgba(0,0,0,0.28)"; ctx.lineWidth = 2;
    for (let y = 36; y < 430; y += 42) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke(); }
    for (let row = 0; row < 10; row++) {
      for (let x = (row % 2) * 44; x < 600; x += 88) {
        ctx.beginPath(); ctx.moveTo(x, row * 42); ctx.lineTo(x, row * 42 + 42); ctx.stroke();
      }
    }
    planks(ctx, 0, 428, 600, 72, "#4e3620");
    // round window with the harbour outside
    ctx.save();
    ctx.beginPath(); ctx.arc(300, 118, 66, 0, 7); ctx.clip();
    skyGradient(ctx, 600, 220, [[0, "#1d2c52"], [1, "#5d4468"]]);
    stars(ctx, 600, 170, 127, 30, 0.8);
    moon(ctx, 326, 92, 21, v.has("windowmoon") ? 1 : 0);
    ctx.fillStyle = "#24365e"; ctx.fillRect(220, 150, 170, 40);
    waves(ctx, 600, 156, 22, 131, "rgba(190,225,255,0.65)");
    boat(ctx, 272, 158, 0.42, "#7a3b2e", "#f2ead8", 0);
    ctx.restore();
    ctx.strokeStyle = "#6e4a2f"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(300, 118, 66, 0, 7); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(300, 52); ctx.lineTo(300, 184);
    ctx.moveTo(234, 118); ctx.lineTo(366, 118); ctx.stroke();
    // painting of a boat
    ctx.fillStyle = "#26335c"; roundRect(ctx, 52, 62, 92, 84, 5); ctx.fill();
    ctx.strokeStyle = "#c9a86a"; ctx.lineWidth = 5; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(58, 68, 80, 72); ctx.clip();
    skyGradient(ctx, 200, 160, [[0, "#5a7aa8"], [1, "#d9a06b"]]);
    boat(ctx, 96, 128, 0.62, "#7a3b2e", v.has("picture") ? "#e8a91c" : "#f2ead8", 0);
    ctx.restore();
    // wall clock
    ctx.fillStyle = "#f2ead8"; ctx.beginPath(); ctx.arc(512, 104, 34, 0, 7); ctx.fill();
    ctx.strokeStyle = "#6e4a2f"; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = INK;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ctx.beginPath(); ctx.arc(512 + Math.sin(a) * 26, 104 - Math.cos(a) * 26, 2.2, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = INK; ctx.lineCap = "round"; ctx.lineWidth = 4;
    const hourA = (v.has("clock") ? 7 : 8) * Math.PI / 6;
    ctx.beginPath(); ctx.moveTo(512, 104);
    ctx.lineTo(512 + Math.sin(hourA) * 17, 104 - Math.cos(hourA) * 17); ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(512, 104); ctx.lineTo(512 + 20, 104 - 8); ctx.stroke();
    // shelves: logbooks left, bottles right
    ctx.fillStyle = "#5d4028"; ctx.fillRect(40, 224, 196, 10); ctx.fillRect(376, 244, 196, 10);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(40, 224, 196, 10); ctx.strokeRect(376, 244, 196, 10);
    books(ctx, 52, 224, ["#b8452e", "#1f8a8c", v.has("book") ? "#7a4fd0" : "#2e7a4f",
      "#e8a91c", "#26335c", "#d64541", "#5d4468", "#1f8a8c"]);
    shelfBottles(ctx, 404, 244, ["#1f8a8c", "#d64541", "#e8a91c", "#2e7a4f", "#7a4fd0"],
      v.has("bottle") ? 2 : -1);
    // stove with kettle
    ctx.fillStyle = "#232946"; roundRect(ctx, 48, 356, 92, 76, 8); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = "#ff8a3c"; roundRect(ctx, 74, 382, 40, 34, 6); ctx.fill();
    ctx.fillStyle = "#ffd873"; ctx.beginPath(); ctx.ellipse(94, 404, 9, 13, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "#10182e"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(120, 356); ctx.lineTo(120, 300); ctx.stroke();
    ctx.fillStyle = v.has("kettle") ? "#d64541" : "#8a97ad";
    ctx.beginPath(); ctx.ellipse(92, 344, 24, 17, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(72, 338); ctx.lineTo(56, 328); ctx.lineTo(70, 348); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(240,244,250,0.8)"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(58, 322); ctx.quadraticCurveTo(48, 306, 58, 292); ctx.stroke();
    // chart table with the harbour map
    ctx.fillStyle = "#5d4028"; ctx.fillRect(196, 384, 208, 14);
    ctx.fillRect(208, 398, 12, 36); ctx.fillRect(380, 398, 12, 36);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(196, 384, 208, 14);
    ctx.fillStyle = "#e8d9b0"; roundRect(ctx, 216, 316, 168, 72, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8a6a3a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(228, 372); ctx.quadraticCurveTo(280, 330, 330, 356);
    ctx.quadraticCurveTo(356, 368, 372, 344); ctx.stroke();
    ctx.strokeStyle = "#1f8a8c"; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(232, 338); ctx.quadraticCurveTo(300, 372, 366, 330); ctx.stroke();
    ctx.setLineDash([]);
    const xx = v.has("mapx") ? 348 : 300, xy = v.has("mapx") ? 336 : 356;
    ctx.strokeStyle = "#d64541"; ctx.lineWidth = 4.4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(xx - 9, xy - 9); ctx.lineTo(xx + 9, xy + 9);
    ctx.moveTo(xx + 9, xy - 9); ctx.lineTo(xx - 9, xy + 9); ctx.stroke();
    lantern(ctx, 238, 306, 0.85, "#ffb84d", true);
    // rug
    ctx.fillStyle = "#7a2e3a"; ctx.beginPath(); ctx.ellipse(300, 456, 150, 30, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = v.has("rug") ? "#1f8a8c" : "#e8a91c"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(300, 456, 118, 21, 0, 0, 7); ctx.stroke();
    ctx.strokeStyle = "rgba(255,233,168,0.8)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(300, 456, 82, 13, 0, 0, 7); ctx.stroke();
    cat(ctx, 300, 448, 1, "smug");
    keeper(ctx, 168, 402, 1.02, "#b8452e");
    lantern(ctx, 512, 300, 1.05, "#ffb84d", !v.has("lamp"));
    ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(512, 262); ctx.lineTo(512, 282); ctx.stroke();
    crate(ctx, 540, 448, 0.9, "#7a4e2c", "✦");
    if (v.has("mouse")) {
      ctx.fillStyle = "#9aa6ba";
      ctx.beginPath(); ctx.ellipse(472, 456, 15, 9, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(486, 450, 7, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(482, 443, 4.5, 0, 7); ctx.fill();
      ctx.strokeStyle = "#c98a9a"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(458, 458); ctx.quadraticCurveTo(442, 452, 438, 440); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(488, 449, 1.7, 0, 7); ctx.fill();
    }
    stringLights(ctx, 150, 210, 450, 210, 30, 5, 139, ["#ffb84d", "#ffd873"]);
    // cosy clutter: herb bundles, framed charts, floorboard glow, firewood
    for (const x of [176, 424]) {
      ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, 44); ctx.lineTo(x, 74); ctx.stroke();
      ctx.fillStyle = "#2e7a4f";
      for (const dx of [-9, 0, 9]) {
        ctx.beginPath(); ctx.ellipse(x + dx, 92, 7, 17, dx * 0.02, 0, 7); ctx.fill();
      }
      ctx.fillStyle = "#c9a86a"; ctx.fillRect(x - 8, 72, 16, 6);
    }
    for (const [x, y, c] of [[196, 120, "#1f8a8c"], [404, 132, "#d64541"]]) {
      ctx.fillStyle = "#5d4028"; roundRect(ctx, x - 26, y - 20, 52, 40, 4); ctx.fill();
      ctx.fillStyle = "#e8d9b0"; roundRect(ctx, x - 20, y - 14, 40, 28, 3); ctx.fill();
      ctx.strokeStyle = c; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x - 14, y + 8); ctx.quadraticCurveTo(x, y - 10, x + 14, y + 4); ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 10, y - 6, 3.4, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,190,110,0.16)"; ctx.lineWidth = 2;
    for (let y = 440; y < 500; y += 14) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke(); }
    for (let i = 0; i < 5; i++) { // firewood stack by the stove
      ctx.fillStyle = ["#8a5a33", "#7a4e2c", "#6e4a2f"][i % 3];
      roundRect(ctx, 146 + (i % 2) * 8, 420 - Math.floor(i / 2) * 13, 44, 11, 5); ctx.fill();
      ctx.strokeStyle = "rgba(16,24,46,0.6)"; ctx.lineWidth = 1.4; ctx.stroke();
    }
  },
};

export const stormNight = {
  id: "storm", name: "6 · STORM NIGHT", time: 120, mood: "caught",
  line: "Last watch. If the light dies, the boats guess. Find them all.",
  diffs: [
    { id: "bolt", x: 150, y: 110, r: 40, alt: { x: 430, y: 110 }, label: "the lightning moved" },
    { id: "beam", x: 300, y: 168, r: 40, alt: { x: 36, y: 196 }, label: "the beam swung the other way" },
    { id: "sail", x: 420, y: 320, r: 36, label: "the storm sail gained stripes" },
    { id: "lamp", x: 84, y: 360, r: 32, label: "the pier lantern drowned" },
    { id: "foam", x: 210, y: 420, r: 36, label: "a foam crest grew teeth" },
    { id: "flag", x: 540, y: 150, r: 30, label: "the storm flag turned white" },
    { id: "barrel", x: 330, y: 452, r: 32, label: "a barrel is adrift" },
    { id: "gull", x: 486, y: 96, r: 30, label: "one brave gull appeared" },
    { id: "windows", x: 96, y: 252, r: 32, label: "a lighthouse window went dark" },
    { id: "cat", x: 520, y: 440, r: 32, label: "Sable is hiding under the crate" },
  ],
  draw(ctx, v) {
    skyGradient(ctx, 600, 500, [[0, "#0c142e"], [0.5, "#1c2a4e"], [1, "#2c3d63"]]);
    stars(ctx, 600, 160, 149, 26, 0.5);
    moon(ctx, 540, 56, 22, 1);
    // storm clouds
    ctx.fillStyle = "rgba(24,32,58,0.95)";
    for (const [x, y, r] of [[70, 44, 62], [190, 30, 74], [330, 42, 68], [470, 28, 72], [580, 46, 58]]) {
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.42, 0, 0, 7); ctx.fill();
    }
    ctx.fillStyle = "rgba(52,66,102,0.8)";
    for (const [x, y, r] of [[130, 66, 54], [400, 62, 60]]) {
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.4, 0, 0, 7); ctx.fill();
    }
    // lightning: left sky normally, right sky when Sable moves it
    const boltX = v.has("bolt") ? 430 : 150;
    ctx.fillStyle = "#ffe873";
    ctx.shadowColor = "rgba(255,232,115,0.9)"; ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.moveTo(boltX + 16, 52); ctx.lineTo(boltX - 14, 118); ctx.lineTo(boltX + 2, 118);
    ctx.lineTo(boltX - 20, 178); ctx.lineTo(boltX + 22, 104); ctx.lineTo(boltX + 6, 104);
    ctx.lineTo(boltX + 30, 52); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;
    // lighthouse + beam (beam direction is a difference)
    lighthouse(ctx, 96, 400, 1.22, "#d64541", true);
    if (v.has("windows")) { // darken one tower window
      ctx.fillStyle = "#26335c"; roundRect(ctx, 90, 244, 12, 16, 4); ctx.fill();
    }
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath();
    if (v.has("beam")) { // beam sweeps left, out to sea behind the tower
      ctx.moveTo(84, 252); ctx.lineTo(-30, 150); ctx.lineTo(-30, 250);
    } else {             // beam sweeps right, over the harbour
      ctx.moveTo(108, 252); ctx.lineTo(600, 128); ctx.lineTo(600, 238);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
    flag(ctx, 528, 182, 0.95, v.has("flag") ? "#f2ead8" : "#d64541", "✦");
    if (v.has("gull")) gull(ctx, 486, 96, 0.9, -1, "#e8eef7");
    // sea with big waves
    const sea = ctx.createLinearGradient(0, 356, 0, 500);
    sea.addColorStop(0, "#27406e"); sea.addColorStop(1, "#12203f");
    ctx.fillStyle = sea; ctx.fillRect(0, 356, 600, 144);
    ctx.fillStyle = "#1d3460";
    for (const [x, y, w] of [[40, 402, 190], [300, 392, 220], [120, 448, 260], [420, 446, 210]]) {
      ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 22, 0, Math.PI, 0); ctx.fill();
    }
    waves(ctx, 600, 366, 118, 157, "rgba(200,230,255,0.65)");
    // foam crest: plain swell normally, toothed crest when changed
    ctx.strokeStyle = "#eaf4ff"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    if (v.has("foam")) {
      ctx.moveTo(146, 428);
      for (let i = 0; i < 6; i++) ctx.lineTo(158 + i * 22, i % 2 ? 428 : 406);
      ctx.lineTo(282, 428);
    } else {
      ctx.moveTo(146, 424); ctx.quadraticCurveTo(210, 398, 282, 424);
    }
    ctx.stroke();
    ctx.save(); ctx.translate(420, 384); ctx.rotate(0.09); ctx.translate(-420, -384);
    boat(ctx, 420, 384, 1, "#5d2e24", "#e8dcc0", v.has("sail") ? 3 : 0);
    ctx.restore();
    boat(ctx, 238, 404, 0.58, "#2e5a6e", "#d9cdb2", 0);
    planks(ctx, 0, 462, 600, 38, "#3e2c1c");
    if (v.has("barrel")) barrel(ctx, 330, 452, 0.92, "#8a5a33", "#d64541");
    barrel(ctx, 176, 458, 0.9);
    crate(ctx, 520, 452, 1, "#7a4e2c", "⚓");
    if (v.has("cat")) cat(ctx, 520, 424, 0.9, "caught");
    keeper(ctx, 258, 440, 1, "#e8a91c", "#26335c");
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(84, 462); ctx.lineTo(84, 384); ctx.stroke();
    lantern(ctx, 84, 360, 1.05, "#ffb84d", !v.has("lamp"));
    // rain
    ctx.strokeStyle = "rgba(190,220,255,0.5)"; ctx.lineWidth = 2; ctx.lineCap = "round";
    for (let i = 0; i < 70; i++) {
      const x = ((i * 83) % 620) - 10, y = (i * 57) % 480;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 20); ctx.stroke();
    }
    // whitecaps, spray and foreground rocks: the storm feels closer
    ctx.strokeStyle = "rgba(234,244,255,0.8)"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    for (const [x, y, w] of [[36, 382, 74], [286, 374, 92], [470, 396, 84], [120, 436, 96], [392, 442, 88]]) {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y - 15, x + w, y); ctx.stroke();
    }
    ctx.fillStyle = "rgba(234,244,255,0.75)";
    for (let i = 0; i < 42; i++) {
      const x = (i * 67) % 600, y = 360 + (i * 41) % 110;
      ctx.beginPath(); ctx.arc(x, y, 1.8 + (i % 3), 0, 7); ctx.fill();
    }
    ctx.fillStyle = "#16223f";
    for (const [x, w, h] of [[-14, 96, 34], [512, 104, 40]]) {
      ctx.beginPath(); ctx.moveTo(x, 500); ctx.lineTo(x + w * 0.3, 500 - h);
      ctx.lineTo(x + w * 0.68, 500 - h * 0.72); ctx.lineTo(x + w, 500); ctx.closePath(); ctx.fill();
    }
  },
};

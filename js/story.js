(function () {
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, v)); };
  var seg = function (p, a, b) { return clamp((p - a) / (b - a)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var out = function (t) { return 1 - Math.pow(1 - t, 3); };

  /* ---------- Garage showroom (works without motion) ---------- */
  var paints = ["#d8322c", "#f2f2ee", "#1f8f8a", "#e7a52b", "#2f4fd0", "#2a2c31", "#8a8f98", "#7a3fb0", "#4f8a3a"];
  var fleet = $("fleet");
  for (var i = 0; i < 18; i++) {
    var slot = document.createElement("div");
    slot.style.setProperty("--paint", paints[(i * 5 + Math.floor(i / 9) * 2) % paints.length]);
    slot.style.transitionDelay = (i % 9) * 60 + Math.floor(i / 9) * 120 + "ms";
    slot.innerHTML = window.CarArt.side();
    slot.querySelector("svg").style.width = "100%";
    slot.querySelector("svg").style.display = "block";
    slot.querySelector("svg").style.transform = "scale(" + (0.82 + ((i * 7) % 5) * 0.045) + "," + (0.9 + ((i * 3) % 4) * 0.05) + ")";
    slot.querySelector("svg").style.transformOrigin = "50% 100%";
    fleet.appendChild(slot);
  }
  document.querySelectorAll("[data-paint]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      root.style.setProperty("--paint", btn.getAttribute("data-paint"));
      document.querySelectorAll("[data-paint]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    });
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { document.querySelector(".top").classList.add("solid"); return; }
  root.classList.add("motion");

  var story = $("story");
  var stage = $("stage");
  var header = document.querySelector(".top");
  var side = $("side"), intro = $("intro"), ground = $("ground"), rig = $("rig");
  var garageBox = $("garageBox"), garageFront = $("garageFront"), shutter = $("shutter"), sideCar = $("sideCar");
  var hoist = $("hoist"), cable = $("cable"), crate = $("crate");
  var giant = $("giant"), skyline = $("skyline"), roadEdge = $("roadEdge");
  var introStats = $("introStats"), modesView = $("modes"), modesTrack = $("modesTrack");
  var hint = $("hint"), loadNote = $("loadNote");
  var introT = 0;
  var topview = $("drive"), roadSvg = $("roadSvg"), topCar = $("topCar");
  var mileHead = $("mileHead"), miles = $("miles");
  var mileItems = Array.prototype.slice.call(miles.children);
  var city = $("city"), cityWorld = $("cityWorld"), cityCar = $("cityCar");
  var night = $("night"), lightsSvg = $("lightsSvg"), cityShade = $("cityShade");
  var cityTitle = $("cityTitle"), cityLead = $("cityLead");
  var places = Array.prototype.slice.call(document.querySelectorAll(".place"));
  var clouds = $("clouds");
  var hud = $("hud"), speedEl = $("speed"), gearEl = $("gear"), bar = $("progressBar");
  var spins = sideCar.querySelectorAll(".spin");

  // Timeline boundaries in story progress.
  var T = {
    exit0: 0.0, exit1: 0.07,
    load0: 0.07, load1: 0.11,
    lift0: 0.11, lift1: 0.16,
    modes0: 0.16, modes1: 0.38,
    flip0: 0.38, flip1: 0.44,
    turn0: 0.44, turn1: 0.52,
    mile0: 0.52, mile1: 0.70,
    city0: 0.70, city1: 0.76,
    zoom0: 0.74, zoom1: 0.83,
    cloud0: 0.89, cloud1: 0.93
  };

  /* ---------- Scenery ---------- */
  function rng(seed) {
    return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  }

  function buildSkyline() {
    var r = rng(7), x = 0, s = "";
    while (x < 3000) {
      var w = 60 + r() * 120, h = 60 + r() * 200;
      s += '<rect x="' + x + '" y="' + (300 - h) + '" width="' + w + '" height="' + h + '"/>';
      if (r() < 0.18) s += '<circle cx="' + (x + w / 2) + '" cy="' + (300 - h) + '" r="' + w * 0.32 + '"/>';
      if (r() < 0.08) s += '<rect x="' + (x + w + 6) + '" y="20" width="14" height="280"/>';
      x += w + 8 + r() * 30;
    }
    var tile = '<svg viewBox="0 0 3000 300" fill="#e7e4dd">' + s + "</svg>";
    skyline.innerHTML = tile + tile;
  }

  function buildCity() {
    var r = rng(42), s = "", l = "";
    s += '<rect width="1600" height="1600" fill="#c9d3b8"/>';
    // Blocks on a grid around the central avenue x=800.
    var cell = 200;
    for (var gx = 0; gx < 8; gx++) {
      for (var gy = 0; gy < 8; gy++) {
        var bx = gx * cell, by = gy * cell;
        s += '<rect x="' + (bx + 18) + '" y="' + (by + 18) + '" width="' + (cell - 36) + '" height="' + (cell - 36) + '" rx="10" fill="#e6dfcf"/>';
      }
    }
    // Streets
    for (var k = 0; k <= 8; k++) {
      s += '<rect x="' + (k * cell - 14) + '" y="0" width="28" height="1600" fill="#8d8f93"/>';
      s += '<rect x="0" y="' + (k * cell - 14) + '" width="1600" height="28" fill="#8d8f93"/>';
    }
    function buildings(bx, by) {
      for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) {
        var x = bx + 30 + a * 74, y = by + 30 + b * 74;
        var w = 50 + r() * 16, h = 50 + r() * 16;
        var tone = ["#d8c7a8", "#cbb894", "#e2d4b8", "#bfae90"][Math.floor(r() * 4)];
        s += '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + w + '" height="' + h + '" rx="4" fill="#000" opacity=".14"/>';
        s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + tone + '"/>';
        if (r() < 0.22) {
          s += '<circle cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" r="' + w * 0.3 + '" fill="#2a9d97"/>';
          s += '<circle cx="' + (x + w / 2 - 5) + '" cy="' + (y + h / 2 - 5) + '" r="' + w * 0.1 + '" fill="#7fd3cc"/>';
          l += '<circle cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" r="' + w * 0.3 + '" fill="#3fd0c6" opacity=".55"/>';
        }
        for (var q = 0; q < 4; q++) {
          if (r() < 0.6) l += '<rect x="' + (x + 8 + (q % 2) * 24) + '" y="' + (y + 8 + Math.floor(q / 2) * 24) + '" width="10" height="10" fill="#ffcf6b" opacity=".9"/>';
        }
      }
    }
    var special = { "2,3": 1, "5,3": 1, "2,4": 1, "5,4": 1, "1,3": 1, "6,3": 1, "1,4": 1, "6,4": 1 };
    for (gx = 0; gx < 8; gx++) for (gy = 0; gy < 8; gy++) {
      if (!special[gx + "," + gy]) buildings(gx * cell, gy * cell);
    }
    function area(x, y, fill) {
      s += '<rect x="' + (x + 14) + '" y="' + (y + 14) + '" width="372" height="172" rx="12" fill="' + fill + '"/>';
    }
    // Bazaar (top-left)
    area(200, 600, "#e8c99a");
    var stall = ["#d8322c", "#e7a52b", "#1f8f8a", "#f2f2ee", "#2f4fd0"];
    for (var i2 = 0; i2 < 9; i2++) for (var j2 = 0; j2 < 4; j2++) {
      s += '<rect x="' + (232 + i2 * 38) + '" y="' + (632 + j2 * 36) + '" width="28" height="24" rx="3" fill="' + stall[(i2 + j2) % 5] + '"/>';
      l += '<circle cx="' + (246 + i2 * 38) + '" cy="' + (644 + j2 * 36) + '" r="4" fill="#ffd27a"/>';
    }
    // Park (top-right)
    area(1000, 600, "#7fb069");
    s += '<ellipse cx="1200" cy="700" rx="60" ry="34" fill="#6fb7d6"/>';
    for (i2 = 0; i2 < 34; i2++) {
      var tx = 1030 + r() * 340, ty = 630 + r() * 140;
      if (Math.abs(tx - 1200) < 75 && Math.abs(ty - 700) < 48) continue;
      s += '<circle cx="' + tx + '" cy="' + ty + '" r="' + (10 + r() * 8) + '" fill="' + (r() < 0.5 ? "#3f7d3a" : "#4f9145") + '"/>';
    }
    // Station (bottom-left)
    area(200, 800, "#cfc8bb");
    for (i2 = 0; i2 < 3; i2++) {
      s += '<rect x="0" y="' + (900 + i2 * 22) + '" width="600" height="4" fill="#5b5d62"/>';
    }
    s += '<rect x="250" y="830" width="300" height="56" rx="6" fill="#b9a27c"/>';
    s += '<circle cx="400" cy="858" r="22" fill="#2a9d97"/>';
    s += '<rect x="260" y="894" width="220" height="16" rx="6" fill="#2f4fd0"/>';
    l += '<rect x="250" y="830" width="300" height="56" rx="6" fill="#ffcf6b" opacity=".35"/>';
    // Stadium (bottom-right)
    area(1000, 800, "#d9d2c3");
    s += '<ellipse cx="1200" cy="900" rx="160" ry="74" fill="#9aa0a8"/>';
    s += '<ellipse cx="1200" cy="900" rx="128" ry="52" fill="#5aa04e"/>';
    s += '<path d="M1200 848v104" stroke="#fff" stroke-width="3"/><circle cx="1200" cy="900" r="16" fill="none" stroke="#fff" stroke-width="3"/>';
    l += '<ellipse cx="1200" cy="900" rx="128" ry="52" fill="#b8f5a0" opacity=".35"/>';
    // Central avenue
    s += '<rect x="740" y="0" width="120" height="1600" fill="#2a2b30"/>';
    s += '<path d="M800 0V1600" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-dasharray="30 30"/>';
    s += '<path d="M748 0V1600M852 0V1600" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>';
    // Traffic
    for (i2 = 0; i2 < 16; i2++) {
      var cy = i2 * 100 + r() * 50, lane = i2 % 2 ? 770 : 830;
      if (Math.abs(cy - 800) < 160) continue;
      s += '<rect x="' + (lane - 9) + '" y="' + cy + '" width="18" height="34" rx="5" fill="' + paints[i2 % paints.length] + '"/>';
      l += '<circle cx="' + lane + '" cy="' + (cy + 36) + '" r="8" fill="#fff3c4" opacity=".7"/>';
    }
    for (i2 = 0; i2 < 40; i2++) {
      l += '<circle cx="736" cy="' + i2 * 40 + '" r="5" fill="#ffd27a"/><circle cx="864" cy="' + i2 * 40 + '" r="5" fill="#ffd27a"/>';
    }
    $("citySvg").innerHTML = s;
    lightsSvg.innerHTML = l;
  }

  var cloudEls = [];
  var cloudFill = document.createElement("div");
  function buildClouds() {
    var r = rng(3);
    for (var i = 0; i < 22; i++) {
      var c = document.createElement("div");
      c.className = "cloud";
      var size = 22 + r() * 30;
      c.style.width = size + "vmax";
      c.style.height = size * 0.75 + "vmax";
      c.style.left = -size / 2 + "vmax";
      c.style.top = ((i / 22) * 130 - 25) + "vh";
      c._d = r() * 0.35;
      c._y = (r() - 0.5) * 20;
      clouds.appendChild(c);
      cloudEls.push(c);
    }
    cloudFill.className = "cloud-fill";
    clouds.appendChild(cloudFill);
  }

  buildSkyline();
  buildCity();
  buildClouds();

  /* ---------- Layout ---------- */
  var L = {};
  var pathEl, worldG;

  function layout() {
    var W = stage.clientWidth, H = stage.clientHeight;
    var mobile = W <= 760;
    L.W = W; L.H = H; L.mobile = mobile;

    L.g0 = H - Math.max(introStats.offsetHeight + 18, mobile ? 120 : 130);
    L.g0 = Math.min(L.g0, H * 0.84);
    L.cw = mobile ? Math.min(W * 0.62, 300) : clamp(W * 0.3, 320, 520);
    var room = mobile ? L.g0 - (intro.offsetTop + intro.offsetHeight) - 16 : H * 0.42 - 110;
    // Garage height is cw * 220/560 * 1.55.
    L.cw = Math.max(150, Math.min(L.cw, room / (220 / 560 * 1.55)));
    if (!mobile) L.cw = Math.min(L.cw, (intro.offsetLeft - Math.max(32, W * 0.06) - 24) / 1.25);
    L.ch = L.cw * 220 / 560;
    L.gw = L.cw * 1.25;
    L.gh = L.ch * 1.55;
    stage.style.setProperty("--cw", L.cw + "px");
    stage.style.setProperty("--gw", L.gw + "px");
    stage.style.setProperty("--gh", L.gh + "px");

    L.g1 = H * 0.42;
    L.garageX = mobile ? (W - L.gw) / 2 : Math.max(32, W * 0.06);
    L.carStart = L.garageX + (L.gw - L.cw) / 2;
    L.carMid = W / 2 - L.cw / 2;

    L.trackMax = Math.max(0, modesTrack.scrollWidth - W);
    L.giantW = giant.offsetWidth;
    L.giantH = giant.offsetHeight;

    // Top-down road
    L.rw = mobile ? 84 : clamp(W * 0.13, 140, 210);
    L.tw = L.rw * 0.62 * 240 / 112 * 0.72;
    stage.style.setProperty("--tw", L.tw + "px");
    L.th = L.tw * 112 / 240;
    L.roadX = mobile ? 16 + L.rw / 2 : W / 2;
    L.mileGap = mobile ? H * 0.42 : H * 0.5;
    L.mileLen = L.mileGap * (mileItems.length + 0.6);

    var R = mobile ? Math.min(W * 0.4, 180) : Math.min(W, H) * 0.32;
    var y0 = 0;
    var xEnd = R;
    var d = "M " + (-W * 3) + " " + y0 + " L 0 " + y0 +
      " A " + R + " " + R + " 0 0 1 " + xEnd + " " + R +
      " L " + xEnd + " " + (R + L.mileLen + H * 4);
    roadSvg.setAttribute("viewBox", "0 0 " + W + " " + H);
    roadSvg.innerHTML =
      '<g id="world">' +
      '<path d="' + d + '" fill="none" stroke="#d9d5cc" stroke-width="' + (L.rw + 16) + '"/>' +
      '<path id="roadPath" d="' + d + '" fill="none" stroke="#1c1d21" stroke-width="' + L.rw + '"/>' +
      '<path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="28 26"/>' +
      "</g>";
    pathEl = $("roadPath");
    worldG = $("world");
    L.arcStart = W * 3;
    L.arcEnd = L.arcStart + (Math.PI / 2) * R;
    L.R = R;

    var mx = L.roadX + L.rw / 2 + (mobile ? 22 : 70);
    miles.style.left = mx + "px";
    miles.style.right = mobile ? "0" : "auto";
    miles.style.setProperty("--tick", (mobile ? 0 : 50) + "px");
    mileItems.forEach(function (m, i) { m.style.top = (i * L.mileGap) + "px"; });
    L.mileTop = mobile ? mileHead.offsetTop + mileHead.offsetHeight + 20 : 130;

    // City world: avenue is 120/1600 of the world width.
    L.world = Math.max(W, H) * 1.15;
    stage.style.setProperty("--world", L.world + "px");
    L.cityStartScale = L.rw / (L.world * 120 / 1600);
    var spots = [[400, 700], [1200, 700], [400, 900], [1200, 900]];
    places.forEach(function (pl, i) {
      if (mobile) { pl.style.left = pl.style.top = ""; return; }
      var k = L.world / 1600;
      var sx = W / 2 + (spots[i][0] - 800) * k;
      var sy = H / 2 + (spots[i][1] - 800) * k;
      sx = clamp(sx, 130, W - 130);
      pl.style.left = sx - 110 + "px";
      pl.style.top = sy - 32 + "px";
    });

    L.scrollLen = story.offsetHeight - H;
    L.storyTop = story.offsetTop;
  }

  /* ---------- Render ---------- */
  var p = 0, target = 0, last = 0, vel = 0, speed = 0;

  function show(el, o) {
    el.style.opacity = o;
    el.style.visibility = o <= 0.001 ? "hidden" : "visible";
  }
  function fade(el, o) { el.style.opacity = o; }

  function render(p) {
    var W = L.W, H = L.H;

    // Side scene
    var load = seg(p, T.load0, T.load1);
    var lift = ease(seg(p, T.lift0, T.lift1));
    var drive = seg(p, T.modes0 + 0.015, T.modes1 - 0.01);
    var flip = seg(p, T.flip0, T.flip1);

    var gy = lerp(L.g0, L.g1, lift);
    var band = ease(seg(flip, 0, 0.7));
    gy = lerp(gy, H * 0.5 - L.rw / 2, band);
    ground.style.transform = "translate3d(0," + gy + "px,0)";
    ground.style.clipPath = flip > 0 ? "inset(0 0 " + (H - lerp(H, L.rw, band)) + "px 0)" : "none";
    ground.style.backgroundColor = flip > 0 ? "#1c1d21" : "";
    roadEdge.style.opacity = 1 - band;
    rig.style.transform = "translate3d(0," + gy + "px,0)";

    var introO = 1 - seg(p, 0.02, 0.065);
    intro.style.opacity = introO;
    intro.style.transform = "translate3d(0," + (-60 * (1 - introO)) + "px,0)";
    intro.style.visibility = introO <= 0 ? "hidden" : "visible";
    fade(introStats, 1 - seg(p, 0.06, 0.11));
    fade(hint, 1 - seg(p, 0, 0.02));

    // Garage: shutter opens, then the world scrolls left as the car drives out.
    shutter.style.transform = "scaleY(" + (1 - ease(Math.max(introT, seg(p, 0, 0.02)))) + ")";
    var roll = ease(seg(p, 0.01, T.exit1));
    var carX = lerp(L.carStart, L.carMid, roll);
    var garageX = L.garageX - roll * (L.garageX + L.gw + 40);
    garageBox.style.transform = garageFront.style.transform = "translate3d(" + garageX + "px,0,0)";
    garageBox.style.visibility = garageFront.style.visibility = roll >= 1 ? "hidden" : "visible";

    var driveDist = drive * L.trackMax * 1.2 + roll * W * 0.8 + flip * 200;
    sideCar.style.transform = "translate3d(" + carX + "px," + (Math.sin(driveDist / 40) * 0.8 * (drive > 0 && drive < 1 ? 1 : 0)) + "px,0)";
    var ang = (driveDist / (L.cw * 40 / 560)) * 57.3;
    for (var s = 0; s < spins.length; s++) spins[s].setAttribute("transform", "rotate(" + ang + ")");
    roadEdge.style.backgroundPosition = (-driveDist) + "px 8px, 0 0";

    // Crate on the roof rack. Rack top is at y=22/220 of the car, centered at x=265/560.
    var roofY = L.ch * (220 - 22) / 220;
    var drop = out(seg(load, 0, 0.7));
    var crateY = lerp(H, roofY, drop);
    hoist.style.transform = "translate3d(" + (carX + L.cw * 265 / 560) + "px,0,0)";
    crate.style.transform = "translate3d(0," + (-crateY) + "px,0)";
    var crateH = L.cw * 0.1;
    var cableY = lerp(crateY + crateH, H * 1.2, ease(seg(load, 0.7, 1)));
    cable.style.transform = "translate3d(0," + (-cableY) + "px,0)";
    cable.style.visibility = load > 0 && load < 1 ? "visible" : "hidden";
    crate.style.visibility = load > 0 ? "visible" : "hidden";
    var noteO = seg(p, T.load0 - 0.005, T.load0 + 0.01) * (1 - seg(p, T.load1 - 0.005, T.lift0 + 0.02));
    loadNote.style.opacity = noteO;
    loadNote.style.transform = "translate3d(0," + (20 * (1 - noteO)) + "px,0)";

    // Giant text and skyline
    var gO = seg(p, T.lift0 + 0.02, T.lift1) * (1 - flip);
    fade(giant, gO);
    var gx = lerp(W * 0.15, W - L.giantW - W * 0.1, drive);
    giant.style.transform = "translate3d(" + gx + "px," + (gy - L.giantH * 0.86) + "px,0)";
    fade(skyline, Math.max(gO * 0.9, (L.mobile ? 0 : 0.5) * (1 - flip)));
    skyline.style.transform = "translate3d(" + (-drive * W * 1.2) + "px," + (gy - H) + "px,0)";

    var mO = seg(p, T.lift0 + 0.015, T.lift1) * (1 - seg(flip, 0, 0.5));
    fade(modesView, mO);
    modesView.style.visibility = mO <= 0 ? "hidden" : "visible";
    modesTrack.style.transform = "translate3d(" + (-drive * L.trackMax) + "px,0,0)";

    // Flip to top view
    var sideO = 1 - seg(flip, 0.6, 0.9);
    show(side, sideO);
    var carO = 1 - seg(flip, 0.1, 0.5);
    sideCar.style.opacity = carO;
    hoist.style.opacity = carO;
    if (flip > 0) {
      sideCar.style.transform = "translate3d(" + carX + "px," + (band * L.rw * 0.5) + "px,0) scaleY(" + lerp(1, 0.4, band) + ")";
      sideCar.style.transformOrigin = "50% 100%";
    }

    var topO = seg(flip, 0.5, 0.85) * (p < T.city1 ? 1 : 0);
    show(topview, topO);

    if (topO > 0) {
      var turn = seg(p, T.turn0, T.turn1);
      var mile = seg(p, T.mile0, T.mile1);
      var leave = seg(p, T.city0, T.city1);
      var startLen = L.arcStart - W * 0.3;
      var len;
      if (p < T.turn1) len = lerp(startLen, L.arcEnd + 40, ease(turn) * 0.6 + turn * 0.4);
      else len = L.arcEnd + 40 + mile * L.mileLen + leave * H * 0.8;
      if (p < T.turn0) len = startLen - (1 - flip) * 120;

      var pt = pathEl.getPointAtLength(len);
      var pt2 = pathEl.getPointAtLength(len + 2);
      var rot = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;

      // Camera: keep car near center, settling the vertical road at L.roadX.
      var settle = ease(turn);
      var anchorX = lerp(W * 0.5, L.roadX, settle);
      var anchorY = L.mobile ? lerp(H * 0.5, H * 0.62, settle) : H * 0.5;
      var camX = pt.x - anchorX;
      var camY = pt.y - anchorY;
      // Before the turn finishes, blend camera so the road stays level.
      worldG.setAttribute("transform", "translate(" + (-camX) + " " + (-camY) + ")");
      topCar.style.transform = "translate3d(" + (anchorX - L.tw / 2) + "px," + (anchorY - L.th / 2) + "px,0) rotate(" + rot + "deg)";

      var headO = seg(p, T.turn1 - 0.02, T.mile0 + 0.01) * (1 - seg(leave, 0, 0.4));
      fade(mileHead, headO);
      mileHead.querySelectorAll(".sweep").forEach(function (el) { el.classList.toggle("in", headO > 0.2); });

      var milesY = anchorY + L.mileGap * 0.5 - mile * L.mileLen - leave * H * 0.8 + (1 - turn) * H;
      miles.style.transform = "translate3d(0," + milesY + "px,0)";
      fade(miles, seg(p, T.turn1 - 0.03, T.mile0) * (1 - seg(leave, 0, 0.5)));
      mileItems.forEach(function (m, i) {
        var y = milesY + i * L.mileGap;
        var dist = Math.abs(y - anchorY) / (H * 0.5);
        var edge = clamp((y - L.mileTop) / 80) * clamp((H - 30 - y) / 80);
        m.style.opacity = clamp(1.3 - dist, 0.2, 1) * edge;
      });
    }

    // City
    var cityIn = seg(p, T.city0, T.city1);
    var cityO = cityIn > 0 ? 1 : 0;
    show(city, cityO);
    if (cityO) {
      var zoom = ease(seg(p, T.zoom0, T.zoom1));
      var scale = lerp(L.cityStartScale, 1, zoom);
      var anchorY2 = L.mobile ? H * 0.62 : H * 0.5;
      var cx = lerp(L.roadX, W / 2, zoom);
      var cy = lerp(anchorY2, H / 2, zoom);
      // Reveal the city from the bottom up.
      city.style.clipPath = "inset(" + ((1 - ease(cityIn)) * 100) + "% 0 0 0)";
      cityWorld.style.transform = "translate3d(" + (cx - W / 2) + "px," + (cy - H / 2) + "px,0) scale(" + scale + ")";
      var carScale = lerp(1, L.mobile ? 0.6 : 0.42, zoom);
      cityCar.style.transform = "translate3d(" + (cx - L.tw / 2) + "px," + (cy - L.th / 2) + "px,0) rotate(90deg) scale(" + carScale + ")";

      var n = ease(seg(p, 0.76, 0.82));
      fade(night, n * 0.72);
      fade(lightsSvg, n);
      fade(cityShade, n);
      var tO = seg(p, 0.8, 0.83);
      fade(cityTitle, tO);
      cityTitle.style.transform = "translate3d(0," + (30 * (1 - out(tO))) + "px,0)";
      fade(cityLead, seg(p, 0.81, 0.84));
      places.forEach(function (pl, i) {
        var o = out(seg(p, 0.81 + i * 0.007, 0.84 + i * 0.007));
        pl.style.opacity = o;
        pl.style.transform = "translate3d(0," + (24 * (1 - o)) + "px,0) scale(" + lerp(0.9, 1, o) + ")";
      });
    }

    // Clouds
    var c = seg(p, T.cloud0, T.cloud1);
    clouds.style.visibility = c > 0 ? "visible" : "hidden";
    if (c > 0) {
      cloudEls.forEach(function (el) {
        var t = clamp((c - el._d) / 0.65);
        el.style.transform = "translate3d(" + lerp(-30, 140, t) + "vw," + el._y * t + "vh,0) scale(" + lerp(0.9, 1.8, t) + ")";
      });
      fade(cloudFill, ease(seg(c, 0.3, 0.85)));
    }

    // HUD
    var hudOn = p > T.lift0 && p < T.cloud0 + 0.03;
    hud.classList.toggle("on", hudOn);
    var dark = p > 0.79 && p < T.cloud0 + 0.015;
    var inStory = window.scrollY < L.storyTop + L.scrollLen - 2;
    hud.classList.toggle("dark", dark);
    header.classList.toggle("dark", dark && inStory);
    header.classList.toggle("solid", !inStory || (p > T.turn0 + 0.03 && !dark));
    bar.style.transform = "scaleY(" + p + ")";
    bar.parentNode.style.opacity = 1 - seg(p, 0.91, 0.93);
  }

  var born = performance.now();
  function frame(now) {
    var dt = Math.min(64, now - (last || now));
    last = now;
    introT = clamp((now - born - 250) / 1200);
    var prev = p;
    p += (target - p) * (1 - Math.pow(0.0015, dt / 1000));
    if (Math.abs(target - p) < 0.00005) p = target;
    vel = lerp(vel, Math.abs(p - prev) / Math.max(dt, 1) * 1000, 0.1);
    var cruising = p > T.lift0 && p < T.cloud0 ? 40 : 0;
    var goal = clamp(cruising + vel * 900, 0, 180);
    speed = lerp(speed, goal, 0.08);
    speedEl.textContent = Math.round(speed);
    gearEl.textContent = speed < 3 ? "N" : String(Math.min(6, 1 + Math.floor(speed / 30)));
    render(p);
    if (introT < 1 || p !== target || Math.abs(speed - goal) > 0.5 || vel > 0.0005) requestAnimationFrame(frame);
    else running = false;
  }

  var running = false;
  function kick() { if (!running) { running = true; last = 0; requestAnimationFrame(frame); } }

  function onScroll() {
    var y = window.scrollY - L.storyTop;
    target = clamp(y / L.scrollLen);
    kick();
  }

  // Jump links
  var jumps = { modes: T.modes0 + 0.005, drive: T.mile0 + 0.02, city: 0.87 };
  document.querySelectorAll("[data-jump]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: L.storyTop + jumps[a.getAttribute("data-jump")] * L.scrollLen, behavior: "smooth" });
      var nav = $("site-nav");
      nav.classList.remove("open");
      document.querySelector(".menu-btn").setAttribute("aria-expanded", "false");
    });
  });

  // Reveal on scroll for the lower sections
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) en.target.classList.add("in"); });
  }, { threshold: 0.25 });
  document.querySelectorAll(".garage .sweep, .finish .sweep, .fleet").forEach(function (el) { io.observe(el); });

  // Cursor
  if (window.matchMedia("(pointer: fine)").matches) {
    var cur = $("cursor");
    var cx = -100, cy = -100, tx = -100, ty = -100;
    document.body.classList.add("has-cursor");
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      cur.classList.toggle("big", !!e.target.closest("a, button"));
    });
    (function follow() {
      cx += (tx - cx) * 0.25; cy += (ty - cy) * 0.25;
      cur.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  // Finish car wheels
  var finishSpins = document.querySelectorAll(".finish-car .spin");
  var t0 = performance.now();
  (function spinFinish(now) {
    var a = (now - t0) * 0.6;
    for (var i = 0; i < finishSpins.length; i++) finishSpins[i].setAttribute("transform", "rotate(" + a + ")");
    requestAnimationFrame(spinFinish);
  })(t0);

  function relayout() { layout(); render(p); onScroll(); }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", relayout);
  document.addEventListener("langchange", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);

  layout();
  var hash = location.hash.slice(1);
  if (jumps[hash]) {
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, L.storyTop + jumps[hash] * L.scrollLen);
    root.style.scrollBehavior = "";
  }
  target = clamp((window.scrollY - L.storyTop) / L.scrollLen);
  p = target;
  render(p);
  onScroll();
})();

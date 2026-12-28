(function () {
  var uid = 0;

  function wheel(cx, cy) {
    var spokes = "";
    for (var i = 0; i < 5; i++) {
      spokes += '<rect x="-3" y="-24" width="6" height="22" rx="2" fill="#d9dde2" transform="rotate(' + i * 72 + ')"/>';
    }
    return (
      '<g transform="translate(' + cx + " " + cy + ')">' +
      '<circle r="40" fill="#141518"/>' +
      '<circle r="27" fill="#3a3e45"/>' +
      '<g class="spin">' + spokes + '<circle r="8" fill="#eef0f2"/><circle r="3" fill="#3a3e45"/></g>' +
      "</g>"
    );
  }

  function side() {
    var id = "sc" + uid++;
    return (
      '<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg">' +
      "<defs>" +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b5a68"/><stop offset="1" stop-color="#151b22"/></linearGradient>' +
      "</defs>" +
      '<ellipse cx="280" cy="208" rx="250" ry="8" fill="#000" opacity=".28"/>' +
      '<g class="roof-cargo">' +
      '<rect x="190" y="22" width="150" height="6" rx="3" fill="#1b1c20"/>' +
      '<rect x="205" y="26" width="6" height="12" fill="#1b1c20"/><rect x="320" y="26" width="6" height="12" fill="#1b1c20"/>' +
      "</g>" +
      '<path class="paint" d="M22 150 C18 128 26 112 52 106 L128 96 C160 62 196 38 250 36 L330 36 C372 38 404 66 432 94 L500 104 C528 108 542 122 542 146 L540 166 C538 174 530 178 520 178 L40 178 C28 178 22 170 22 160 Z"/>' +
      '<path fill="url(#' + id + 's)" d="M22 150 C18 128 26 112 52 106 L128 96 C160 62 196 38 250 36 L330 36 C372 38 404 66 432 94 L500 104 C528 108 542 122 542 146 L540 166 C538 174 530 178 520 178 L40 178 C28 178 22 170 22 160 Z"/>' +
      '<path fill="url(#' + id + 'g)" d="M150 96 C176 70 206 50 250 48 L282 48 L282 96 Z"/>' +
      '<path fill="url(#' + id + 'g)" d="M296 48 L328 48 C362 50 388 72 410 96 L296 96 Z"/>' +
      '<path d="M60 122 L520 122" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>' +
      '<path d="M289 100 L289 168 M168 102 C160 124 160 150 166 170 M404 102 C410 124 410 150 406 170" stroke="#000" stroke-opacity=".22" stroke-width="2" fill="none"/>' +
      '<rect x="236" y="112" width="24" height="5" rx="2.5" fill="#000" opacity=".35"/>' +
      '<rect x="350" y="112" width="24" height="5" rx="2.5" fill="#000" opacity=".35"/>' +
      '<path d="M392 92 l22 -4 l4 10 l-24 2z" class="paint"/>' +
      '<path d="M508 112 C522 114 534 120 538 130 L506 130 Z" fill="#fff6d6"/>' +
      '<path d="M24 118 L52 114 L52 128 L22 132 Z" fill="#ff3b30"/>' +
      '<rect x="150" y="166" width="250" height="10" fill="#000" opacity=".25"/>' +
      '<circle cx="128" cy="170" r="47" fill="#111" opacity=".9"/>' +
      '<circle cx="432" cy="170" r="47" fill="#111" opacity=".9"/>' +
      '<path class="paint" d="M78 176 C78 140 100 120 128 120 C156 120 178 140 178 176 L170 176 C170 146 152 128 128 128 C104 128 86 146 86 176 Z"/>' +
      '<path class="paint" d="M382 176 C382 140 404 120 432 120 C460 120 482 140 482 176 L474 176 C474 146 456 128 432 128 C408 128 390 146 390 176 Z"/>' +
      wheel(128, 170) +
      wheel(432, 170) +
      "</svg>"
    );
  }

  // Faces right (+x).
  function top() {
    return (
      '<svg viewBox="0 0 240 112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="12" width="224" height="96" rx="30" fill="#000" opacity=".3"/>' +
      '<rect x="44" y="2" width="34" height="10" rx="3" fill="#111"/><rect x="164" y="2" width="34" height="10" rx="3" fill="#111"/>' +
      '<rect x="44" y="100" width="34" height="10" rx="3" fill="#111"/><rect x="164" y="100" width="34" height="10" rx="3" fill="#111"/>' +
      '<rect x="142" y="0" width="10" height="12" rx="3" class="paint"/><rect x="142" y="100" width="10" height="12" rx="3" class="paint"/>' +
      '<rect class="paint" x="4" y="8" width="230" height="96" rx="30"/>' +
      '<rect x="4" y="8" width="230" height="96" rx="30" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>' +
      '<path d="M170 22 C196 24 214 34 220 56 C214 78 196 88 170 90" fill="#fff" opacity=".12"/>' +
      '<path d="M58 22 L150 20 C164 30 170 42 170 56 C170 70 164 82 150 92 L58 90 C48 80 44 68 44 56 C44 44 48 32 58 22 Z" fill="#1a2129"/>' +
      '<rect class="paint" x="74" y="26" width="58" height="60" rx="12"/>' +
      '<rect x="74" y="26" width="58" height="60" rx="12" fill="#fff" opacity=".1"/>' +
      '<g class="roof-cargo-top"><rect x="84" y="34" width="40" height="44" rx="4" fill="#c58b4e" stroke="#8a5a2b" stroke-width="3"/><path d="M104 34v44M84 56h40" stroke="#8a5a2b" stroke-width="3"/></g>' +
      '<rect x="222" y="18" width="9" height="20" rx="4" fill="#fff6d6"/><rect x="222" y="74" width="9" height="20" rx="4" fill="#fff6d6"/>' +
      '<rect x="6" y="18" width="7" height="20" rx="3" fill="#ff3b30"/><rect x="6" y="74" width="7" height="20" rx="3" fill="#ff3b30"/>' +
      "</svg>"
    );
  }

  var icons = {
    wheel: ["..###..", ".#...#.", "#..#..#", "#######", "#..#..#", ".#.#.#.", "..###.."],
    taxi: ["..###..", ".#####.", "#.#.#.#", "#######", "#######", ".#...#.", "......."],
    box: ["#######", "#..#..#", "#..#..#", "#######", "#.....#", "#.....#", "#######"],
    flag: ["#......", "######.", "#.#.#.#", "##.#.#.", "#......", "#......", "#......"],
    gear: ["#..#..#", "#..#..#", "#..#..#", "#######", "#..#...", "#..#...", "#..#..."],
    fuel: ["####...", "#..#.#.", "#..#..#", "####..#", "####..#", "####.#.", "####..."],
    light: [".###.", ".#.#.", ".###.", ".#.#.", ".###.", ".#.#.", ".###."],
    cam: [".......", "..##...", "#######", "#..#..#", "#.#.#.#", "#..#..#", "#######"],
    bazaar: ["#######", "#.#.#.#", "#######", ".#...#.", ".#.#.#.", ".#####.", "......."],
    tree: ["...#...", "..###..", ".#####.", "#######", "..###..", "...#...", "...#..."],
    train: [".#####.", "#.....#", "#.#.#.#", "#.....#", "#######", ".#...#.", "#.....#"],
    stadium: ["..###..", ".#...#.", "#.....#", "#.###.#", "#.....#", ".#...#.", "..###.."]
  };

  function icon(name) {
    var rows = icons[name] || icons.wheel;
    var w = rows[0].length;
    var out = '<svg viewBox="0 0 ' + w + " " + rows.length + '" shape-rendering="crispEdges">';
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        if (row[x] === "#") out += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
      }
    });
    return out + "</svg>";
  }

  document.querySelectorAll("[data-car]").forEach(function (el) {
    el.innerHTML = el.getAttribute("data-car") === "top" ? top() : side();
  });
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = icon(el.getAttribute("data-icon"));
  });

  window.CarArt = { side: side, top: top, icon: icon };
})();

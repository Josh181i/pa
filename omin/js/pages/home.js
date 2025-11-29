function renderHome(main) {
    main.innerHTML = [
      '<section class="section">',
      '  <h1 class="section-title" data-translate="Featured videos">Featured videos</h1>',
      '  <p class="section-subtitle" data-translate="Curated sessions to keep your viewers engaged. Scroll or change page to explore more.">Curated sessions to keep your viewers engaged. Scroll or change page to explore more.</p>',
      '  <div id="home-grid" class="video-grid"></div>',
      '  <div id="home-pagination" class="pagination"></div>',
      "</section>"
    ].join("");

    const grid = document.getElementById("home-grid");
    const pag = document.getElementById("home-pagination");
    const allVideos = [...VIDEOS];
    setupPagination(grid, pag, allVideos, 12);
  }
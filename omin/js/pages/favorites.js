function renderFavorites(main) {
    const favIds = getStored(STORE_KEYS.favorites, []);
    main.innerHTML = [
      '<section class="section">',
      '  <h1 class="section-title" data-translate="Favorites">Favorites</h1>',
      '  <p class="section-subtitle" data-translate="All the videos you have marked with the heart will appear here.">All the videos you have marked with the heart will appear here.</p>',
      '  <div id="fav-grid" class="video-grid"></div>',
      '  <div id="fav-pagination" class="pagination"></div>',
      "</section>",
      '<section class="section">',
      '  <h2 class="section-title">Recommended for you</h2>',
      '  <div class="swiper-container">',
      '    <div class="swiper-wrapper"></div>',
      '    <div class="swiper-button-next"></div>',
      '    <div class="swiper-button-prev"></div>',
      '  </div>',
      '</section>'
    ].join("");

    const grid = document.getElementById("fav-grid");
    const pag = document.getElementById("fav-pagination");

    const favVideos = favIds
      .map(id => getVideoById(id))
      .filter(Boolean);

    if (!favVideos.length) {
      grid.innerHTML = '<div class="empty-state" data-translate="You have no favorites yet. Click the heart on any video to add it.">You have no favorites yet. Click the heart on any video to add it.</div>';
      pag.innerHTML = "";
    } else {
      setupPagination(grid, pag, favVideos, 12);
    }

    setupCarousel(main);
  }
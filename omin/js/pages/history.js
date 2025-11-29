function renderHistory(main) {
    const historyRaw = getStored(STORE_KEYS.history, []);
    main.innerHTML = [
      '<section class="section">',
      '  <h1 class="section-title" data-translate="Watch history">Watch history</h1>',
      '  <p class="section-subtitle" data-translate="This is a local demo history stored only in your browser.">This is a local demo history stored only in your browser.</p>',
      '  <div id="hist-grid" class="video-grid"></div>',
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

    const grid = document.getElementById("hist-grid");

    if (!historyRaw.length) {
      grid.innerHTML = '<div class="empty-state" data-translate="You have not watched any sessions yet. Pick something from Home!">You have not watched any sessions yet. Pick something from Home!</div>';
    } else {
      historyRaw.forEach(item => {
        const v = getVideoById(item.id);
        if (!v) return;
        const card = createVideoCard(v);
        grid.appendChild(card);
      });
    }

    setupCarousel(main);
  }
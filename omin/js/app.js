(function () {

  function init() {
    buildShell();

    const main = document.getElementById("main-content");
    const page = getCurrentPageKey();

    switch (page) {
      case "home": renderHome(main); break;
      case "favorites": renderFavorites(main); break;
      case "history": renderHistory(main); break;
      case "playlist": renderPlaylist(main); break;
      default: renderHome(main); break;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();

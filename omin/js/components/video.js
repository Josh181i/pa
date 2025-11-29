const THUMBS = [
  BASE_PATH + "/assets/thumbs/t1.jpg",
  BASE_PATH + "/assets/thumbs/t2.jpg",
  BASE_PATH + "/assets/thumbs/t3.jpg",
  BASE_PATH + "/assets/thumbs/t4.jpg",
  BASE_PATH + "/assets/thumbs/t5.jpg",
  BASE_PATH + "/assets/thumbs/t6.jpg"
];
const VIDEO_SRC = BASE_PATH + "/assets/videos/sample.mp4";
const CATEGORIES = ["Recommended", "Trending", "Gaming", "Music", "Tech", "Lifestyle"];
const TAGS = ["4K", "60fps", "Atmospheric", "Study", "Relax", "Deep Focus", "Loop"];

const VIDEOS = (function buildVideos() {
  const list = [];
  let idCounter = 1;
  for (let c = 0; c < CATEGORIES.length; c++) {
    const cat = CATEGORIES[c];
    for (let i = 1; i <= 12; i++) {
      const thumb = THUMBS[(idCounter - 1) % THUMBS.length];
      const durationMin = 8 + ((i * (c + 1)) % 25);
      const durationSec = (i * 7) % 60;
      const views = 4200 * idCounter + 13500;
      list.push({
        id: String(idCounter),
        title: cat + " session #" + i,
        category: cat,
        duration: durationMin + ":" + String(durationSec).padStart(2, "0"),
        views: views,
        thumb: thumb,
        src: VIDEO_SRC,
        tags: [
          TAGS[(i + c) % TAGS.length],
          TAGS[(i + c + 2) % TAGS.length]
        ],
        channelName: "Channel " + c,
        channelAvatar: "https://i.pravatar.cc/40?u=" + idCounter,
        subscribers: 1000 * c + 2500,
        likes: Math.floor(views / 100),
        dislikes: Math.floor(views / 1000),
        comments: [
          { author: "User1", text: "Great video!", avatar: "https://i.pravatar.cc/40?u=101" },
          { author: "User2", text: "I love this channel.", avatar: "https://i.pravatar.cc/40?u=102" }
        ]
      });
      idCounter++;
    }
  }
  return list;
})();

function getVideoById(id) {
  return VIDEOS.find(v => v.id === String(id));
}

function createVideoCard(video, options) {
  options = options || {};
  const wrapper = document.createElement("article");
  wrapper.className = "video-card";
  const watchHref = resolveHref("watch") + "?id=" + encodeURIComponent(video.id);

  wrapper.innerHTML = [
    '<div class="video-thumb-wrapper">',
    '  <img class="video-thumb" src="' + video.thumb + '" alt="' + escapeHtml(video.title) + '">',
    '  <div class="video-duration">' + video.duration + "</div>",
    "</div>",
    '<div class="video-body">',
    '  <div class="video-title">' + escapeHtml(video.title) + "</div>",
    '  <div class="video-meta">' + escapeHtml(video.category) + " · " + formatViews(video.views) + " views</div>",
    '  <div class="video-tags">' + video.tags.map(t => '<span class="video-tag">' + escapeHtml(t) + "</span>").join("") + "</div>",
    '  <div class="video-actions">',
    '    <button class="btn-pill" type="button">Watch</button>',
    '    <span class="favorite-indicator" title="Add to favorites">&#9825;</span>',
    "  </div>",
    "</div>"
  ].join("");

  wrapper.addEventListener("click", function (e) {
    const isButton = e.target.closest("button") || e.target.classList.contains("favorite-indicator");
    if (e.target.classList.contains("favorite-indicator")) {
      e.stopPropagation();
      toggleFavorite(video.id, e.target);
      return;
    }
    if (isButton && e.target.classList.contains("btn-pill")) {
      window.location.href = watchHref;
      return;
    }
    window.location.href = watchHref;
  });

  const favEl = wrapper.querySelector(".favorite-indicator");
  if (favEl && isFavorite(video.id)) {
    favEl.textContent = "♥";
  }

  return wrapper;
}

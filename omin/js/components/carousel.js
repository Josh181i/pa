function setupCarousel(main) {
    const swiperWrapper = main.querySelector(".swiper-wrapper");
    if (!swiperWrapper) return;

    VIDEOS.slice(0, 10).forEach(video => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      slide.appendChild(createVideoCard(video));
      swiperWrapper.appendChild(slide);
    });

    new Swiper(".swiper-container", {
      loop: true,
      slidesPerView: "auto",
      spaceBetween: 15,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
    });
  }
/***************************************************
==================== JS INDEX ======================

****************************************************/

(function ($) {
  "use strict";

  // Data backgorund js 
  $("[data-background]").each(function () {
    const bg = $(this).data("background"); // shorthand for attr("data-background")
    $(this).css("background-image", `url(${bg})`);
  });

  $("[data-width]").each(function () {
    $(this).css("width", $(this).data("width"));
  });

  $("[data-bg-color]").each(function () {
    $(this).css("background-color", $(this).data("bg-color"));
  });



  /*======================================
  Sidebar Toggle overlay
  ========================================*/

  // Sidebar close
  $(".side-info-close, .offcanvas-overlay").on("click", function () {
    $(".side-info").removeClass("info-open");
    $(".offcanvas-overlay").removeClass("overlay-open");
  });

  // Sidebar open
  $(".side-toggle").on("click", function () {
    $(".side-info").addClass("info-open");
    $(".offcanvas-overlay").addClass("overlay-open");
  });

  // Popup Search Box
  $(".search-open-btn").on("click", function () {
    $(".search__popup").addClass("search-opened");
  });

  $(".search-close-btn").on("click", function () {
    $(".search__popup").removeClass("search-opened");
  });

  /*======================================
     MagnificPopup video view
     ========================================*/
  $(".popup-video").magnificPopup({
    type: "iframe",
  });

  // nice-selector
  $(document).ready(function () {
    $('select.list').niceSelect();
  });

  // hero-3 - section
  if (document.querySelector(".hero-section-3__active")) {
    var swiperhero3 = new Swiper(".hero-section-3__active", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      centeredSlides: false,
      // autoplay: true,
      centerMode: true,
      speed: 400,
      navigation: {
        nextEl: ".hero-section-3__next",
        prevEl: ".hero-section-3__prev",
      },
    });
  }

  // work-steps slider js 
  if ('.work-steps-slider-active__rtl') {
    var text_slider = new Swiper(".work-steps-slider-active__rtl", {
      slidesPerView: 'auto',
      loop: true,
      autoplay: true,
      spaceBetween: 30,
      speed: 30000,
      allowTouchMove: false,
      autoplay: {
        delay: 1,
        reverseDirection: false,
      },
    });
  }

  // progress  js 
  document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".progress-outer");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const outer = entry.target;

            const bar = outer.querySelector(".progress-bar");
            const num = outer.querySelector(".progress-num");

            const value = bar.dataset.width;

            // text set
            num.textContent = value + "%";

            // animate bar
            bar.style.width = value + "%";

            // animate number position
            num.style.left = value + "%";

            observer.unobserve(outer); // ekbar animate hole ar na
          }
        });
      },
      { threshold: 0.3 }
    );

    items.forEach((item) => observer.observe(item));
  });

  // team js  
  document.addEventListener("DOMContentLoaded", function () {
    const teamItems = document.querySelectorAll(".our-team__item");
    teamItems.forEach((item) => {
      const icon = item.querySelector(".icon a");
      icon.addEventListener("click", function (e) {
        e.preventDefault();
        teamItems.forEach((el) => {
          if (el !== item) el.classList.remove("active");
        });

        item.classList.toggle("active");
      });
    });
  });

  // counter js  
  if (document.querySelector(".odometer")) {

    const odometers = document.querySelectorAll(".odometer");

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const count = entry.target.getAttribute("data-count");
          entry.target.innerHTML = count;
        }
      });
    }, { threshold: 1 });

    odometers.forEach(od => observer.observe(od));
  }

  // nice selector js 
  $("select.custom-select").niceSelect();



  // testimonial-slider js 
  if ($(".testimonial-slider__active").length > 0) {
    var design_showcase = new Swiper(".testimonial-slider__active", {
      loop: true,
      speed: 2000,
      slidesPerView: 3,
      spaceBetween: 20,
      centeredSlides: true,
      autoplay: {
        delay: 800,
      },

      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 10,
          centeredSlides: true,
        },
        576: {
          slidesPerView: 2,
          centeredSlides: false,

        },
        768: {
          slidesPerView: 2,
          spaceBetween: 20,
          centeredSlides: false,

        },
        992: {
          slidesPerView: 3,
          spaceBetween: 20
        },

        1200: {
          slidesPerView: 3,
          spaceBetween: 20
        }
      }
    });
  }

  // our-programs js 
  if ($(".our-programs__active").length > 0) {
    var design_showcase = new Swiper(".our-programs__active", {
      loop: true,
      speed: 2000,
      slidesPerView: 4,
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 800,
      },
      navigation: {
        nextEl: ".our-programs__next",
        prevEl: ".our-programs__prev",
      },

      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 10,
          centeredSlides: true,
        },
        576: {
          slidesPerView: 2,
          centeredSlides: false,

        },
        768: {
          slidesPerView: 2,
          spaceBetween: 20,
          centeredSlides: false,

        },
        992: {
          slidesPerView: 3,
          spaceBetween: 20
        },

        1200: {
          slidesPerView: 4,
          spaceBetween: 30,
          centeredSlides: false,
        }
      }
    });
  }



  // fund-listing js 
  $('.col-custom').on("click", function () {
    $('#features-item-thumb').removeClass().addClass($(this).attr('rel'));
    $(this).addClass('active').siblings().removeClass('active');
  });


  // isotope-filter js 
  var $grid = $('.porfolio-items').isotope();
  // filter items on button click
  $('.portfolio__menu').on('click', 'li', function () {
    var filterValue = $(this).attr('data-filter');
    $grid.isotope({ filter: filterValue });

    $('.portfolio__menu li').removeClass('active');
    $(this).addClass('active');
  });

  // donation progres js 
  if ($(".donation-range").length > 0) {
    $(".donation-range").each(function () {
      var $slider = $(this);
      var $wrapper = $slider.closest(".donation-details__amount");
      var $raisedText = $wrapper.find(".raised");
      var goalAmount = 10000;
      var max = parseInt($slider.attr("max"));

      function updateRange(value) {
        var percent = (value / max) * 100;

        // 🎨 Update gradient
        $slider.css(
          "background",
          `linear-gradient(to right,
        var(--primary) 0%,
        var(--primary) ${percent}%,
        #e0e0e0 ${percent}%,
        #e0e0e0 100%)`
        );

        // 💰 Update price text
        $raisedText.html(
          `$${parseInt(value).toLocaleString()} 
        <span>of $${goalAmount.toLocaleString()} raised</span>`
        );
      }

      // Initial
      updateRange($slider.val());

      // On move
      $slider.on("input", function () {
        updateRange($(this).val());
      });
    });
  }

  // donation opation js 
  if ($(".donation-details__inner").length > 0) {
    $(".donation-details__inner").each(function () {
      var $this = $(this);
      var $selected = $this.find(".amount-value"); // top selector
      var $buttons = $this.find(".amount-btn");

      $buttons.on("click", function () {
        var $btn = $(this);
        var value = $btn.text(); // button text, e.g. $25.00

        // Update top selector
        $selected.text(value);

        // Remove active class from all buttons
        $buttons.removeClass("active");

        // Add active class to clicked button
        $btn.addClass("active");

        // Optional: if 'Custom Amount' button clicked, clear selector or open input
        if ($btn.hasClass("custom")) {
          $selected.text(""); // empty for custom input
          // You can open an input field here if needed
        }
      });
    });
  }

  // testimonial-3 active
  if (document.querySelectorAll(".testimonial-3-wrapper").length > 0) {
    var test_3_thumb = new Swiper(".testimonial-3-thumb", {
      spaceBetween: 15,
      slidesPerView: 3,
      freeMode: true,
      watchSlidesProgress: true,
      breakpoints: {
        // when window width is >= px
        576: {
          slidesPerView: 5,
        },
      },
    });
    var swiper2 = new Swiper(".testimonial-3-active", {
      spaceBetween: 10,
      thumbs: {
        swiper: test_3_thumb,
      },
      effect: 'fade',
      fadeEffect: {
        crossFade: true,
      },
    });
  }



})(jQuery);



/***************************************************
==================== JS INDEX ======================
01. Data Background Set
02. Sticky Header
04. Smooth Scroll
05. Fade Animation
06. Preloader
07. Side Info Toggle
08. Mean Menu Init
11. Smooth Anchor Scroll
12. Nice Select Init
****************************************************/

(function ($) {
    "use strict";

    var windowOn = $(window);
    let mm = gsap.matchMedia();

    /* === Data Css Js (index 01) === */
    $("[data-background]").each(function () {
        $(this).css(
            "background-image",
            "url( " + $(this).attr("data-background") + "  )"
        );
    });

    /* === sticky header Js (index 02) === */
    function pinned_header() {
        var lastScrollTop = 0;

        windowOn.on('scroll', function () {
            var currentScrollTop = $(this).scrollTop();
            if (currentScrollTop > lastScrollTop) {
                $('.header-sticky').removeClass('sticky');
                $('.header-sticky').addClass('transformed');
            } else if ($(this).scrollTop() <= 500) {
                $('.header-sticky').removeClass('sticky');
                $('.header-sticky').removeClass('transformed');
            } else {
                // Scrolling up, remove the class
                $('.header-sticky').addClass('sticky');
                $('.header-sticky').removeClass('transformed');
            }
            lastScrollTop = currentScrollTop;
        });
    }
    pinned_header();

    function pinned_header() {
        $(window).on('scroll', function () {
            var scroll = $(this).scrollTop();

            if (scroll > 720) {
                $('.header-area').addClass('scrolled');
            } else {
                $('.header-area').removeClass('scrolled');
            }
        });
    }
    pinned_header();

    /* === Preloader Animation  Js (index 05) === */
    if (document.querySelectorAll(".loader-wrap").length > 0) {
        $(document).ready(function () {
            setTimeout(function () {
                $('#container').addClass('loaded');
            }, 500);

            setTimeout(function () {
                $('.loader-wrap').fadeOut(1000, function () {
                    $(this).remove();
                });
            }, 3000);

            $('.odometer').waypoint(function (direction) {
                if (direction === 'down') {
                    let countNumber = $(this.element).attr("data-count");
                    $(this.element).html(countNumber);
                }
            }, {
                offset: '80%'
            });

        });

        const svg = document.getElementById("svg");
        const tl = gsap.timeline();
        const curve = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
        const flat = "M0 2S175 1 500 1s500 1 500 1V0H0Z";

        tl.to(".loader-wrap-heading .load-text , .loader-wrap-heading .cont", {
            delay: 1.5,
            y: -100,
            opacity: 0,
        });
        tl.to(svg, {
            duration: 0.5,
            attr: {
                d: curve
            },
            ease: "power2.easeIn",
        }).to(svg, {
            duration: 0.5,
            attr: {
                d: flat
            },
            ease: "power2.easeOut",
        });
        tl.to(".loader-wrap", {
            y: -1500,
        });
        tl.to(".loader-wrap", {
            zIndex: -1,
            display: "none",
        });
        tl.from(
            "main", {
            y: 0,
            opacity: 0,
            delay: 0.3,
        },
            "-=1.5"
        );

    }

    /* === Side Info Js (index 06) === */
    $(".side-info-close,.offcanvas-overlay").on("click", function () {
        $(".side-info, .side-info-4").removeClass("info-open");
        $(".offcanvas-overlay").removeClass("overlay-open");
    });
    $(".side-toggle").on("click", function () {
        $(".side-info, .side-info-4").addClass("info-open");
        $(".offcanvas-overlay").addClass("overlay-open");
    });

    /* === Side Info Open/Close (Unified) === */
    $(".side-info-close, .offcanvas-overlay").on("click", function () {
        $(".side-info-4").removeClass("info-open");
        $(".offcanvas-overlay").removeClass("overlay-open");
    });

    $(".side-toggle, .menu-toggle").on("click", function () {
        $(".side-info-4").addClass("info-open");
        $(".offcanvas-overlay").addClass("overlay-open");
    });

    /* === Mean menu activation  Js (index 07) === */
    $('.main-menu').meanmenu({
        meanScreenWidth: "1199",
        meanMenuContainer: '.mobile-menu',
        meanMenuCloseSize: '28px',
    });

    $('.main-menu-all').meanmenu({
        meanScreenWidth: "5000",
        meanMenuContainer: '.mobile-menu',
        meanMenuCloseSize: '28px',
    });

    /* === Nice Select Js (index 11) === */
    $("select").niceSelect();


    $('.odometer').waypoint(function (direction) {
        if (direction === 'down') {
            let countNumber = $(this.element).attr("data-count");
            $(this.element).html(countNumber);
        }
    }, {
        offset: '80%'
    });


    /* === masonry (index 07) === */
    document.addEventListener('DOMContentLoaded', function () {
        var grid = document.querySelector('.gallery__wrapper');
        if (!grid) return;

        imagesLoaded(grid, function () {
            var iso = new Isotope(grid, {
                itemSelector: '.grid-item',
                layoutMode: 'masonry',
                masonry: {
                    gutter: 15,
                    isFitWidth: true,
                }
            });
        });
    });


    /* ===  MagnificPopup image view (index 07) === */
    $(".popup-image").magnificPopup({
        type: "image",
        gallery: {
            enabled: true,
            fitWidth: true
        },
    });



})(jQuery);


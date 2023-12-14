"use strict";
var $doc = $(document),
    $win = $(window),
    newSwarovskilp1 = {
        init: function () {
            var e = this;
            this.productEp(),
            this.youtube(),
            this.carrosselBanner(),
            this.carrosselColecao(),
            this.productEp2(),
            this.bigShelfProducts(),
            setTimeout((function () {
                e.carrosselMostPopular()
            }), 2e3)
        },
        productEp: function () {
            $(".prateleira.vitrine > ul").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: !1,
                autoplay: !0,
                autoplaySpeed: 8e3,
                dots: !0,
                infinite: !0
            })
        },
        youtube: function () {
            function e(e) {
                e.target.playVideo()
            }
            
            function o(e) {
                e.data, YT.PlayerState.PLAYING
            }
            window.YT.ready((function () {
                const dataId = $("#player-video").data("id")
                new window.YT.Player("player-video", {
                    height: "390",
                    width: "640",
                    videoId: `${dataId.length > 1 ? dataId : "hXq_0qcmack"}`,
                    playerVars: {
                        mute: 1,
                        autoplay: 1,
                        playsinline: 1,
                        controls: 0,
                        autohide: 2,
                        wmode: "opaque",
                        showinfo: 0,
                        loop: 1,
                        rel: 0,
                        version: 3,
                        iv_load_policy: 3,
                        showsearch: 0,
                        modestbranding: 1,
                        theme: "dark",
                        playlist: `${dataId.length > 1 ? dataId : "hXq_0qcmack"}`
                    },
                    events: {
                        onReady: e,
                        onStateChange: o
                    }
                })
            }))
        },
        carrosselBannerFullPage: function () {
            $(".slider-banner--fullpage").html('\n    <div class="slider-banner--fullpage--header">\n        <div class="slider-banner--fullpage--controller"></div>\n    </div>\n    <section class="slider-banner--fullpage--slider"></section>\n    '), window.tituloFullPage && ($('<h1 class="slider-banner--fullpage--title"></h1>').prependTo(".slider-banner--fullpage--header"), $(".slider-banner--fullpage--title").text(window.tituloFullPage)), window.bannersFullPage.forEach((function (e) {
                $('<div class="slider-banner--fullpage--slider-item">\n                <img src="https://'.concat(location.host, "/arquivos/").concat(e.imagemFullPage, '"/>\n                <h3 class="slider-banner--fullpage--subtitle">').concat(e.subTituloFullPage, '</h3>\n                <div class="slider-banner--fullpage--text">\n                    <p>').concat(e.textoFullPage, '</p>\n                    <div class="slider-banner--fullpage--link">\n                        <a href="').concat(e.linkFullPage, '">').concat(e.linkTextFullPage, "</a>\n                    </div>\n                </div>\n            </div>")).appendTo(".slider-banner--fullpage--slider")
            })), $(".slider-banner--fullpage--slider").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                centerMode: !0,
                centerPadding: "100px",
                arrows: !0,
                appendArrows: ".slider-banner--fullpage--controller",
                prevArrow: '<button type="button" class="slick-prev"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
                nextArrow: '<button type="button" class="slick-next"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
                autoplay: !0,
                autoplaySpeed: 6e3,
                pauseOnFocus: !0,
                pauseOnHover: !0,
                dots: !1,
                infinite: !0,
                responsive: [{
                    breakpoint: 768,
                    settings: {
                        centerPadding: "30px"
                    }
                }]
            })
        },
        homeCollectionBigShelf: function () {
            $(".js-big-caroussel").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: !0,
                autoplay: !0,
                autoplaySpeed: 5e3,
                pauseOnFocus: !0,
                pauseOnHover: !0,
                dots: !1,
                infinite: !0,
                adaptiveHeight: !0,
                responsive: [{
                    breakpoint: 992,
                    settings: {
                        arrows: !1,
                        dots: !0
                    }
                }]
            })
        },
        carrosselColecao: function () {
            $(".prateleira.vitrine").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: !1,
                autoplay: !0,
                autoplaySpeed: 5e3,
                pauseOnFocus: !1,
                pauseOnHover: !1,
                dots: !0,
                infinite: !0
            })
        },
        carrosselBanner: function () {
            $(".home-banner--principal").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: !0,
                autoplay: !0,
                autoplaySpeed: 7000,
                pauseOnFocus: !1,
                pauseOnHover: !1,
                dots: !1,
                infinite: !0,
                responsive: [{
                    breakpoint: 992,
                    settings: {
                        arrows: !1,
                        dots: !0
                    }
                }]
            })
        },
        carrosselMostPopular: function () {
            $(".prateleira-categoria ul").slick({
                slidesToShow: 4,
                slidesToScroll: 1,
                arrows: !0,
                autoplay: !0,
                autoplaySpeed: 5e3,
                pauseOnFocus: !1,
                pauseOnHover: !1,
                dots: !1,
                infinite: !0,
                responsive: [{
                    breakpoint: 1020,
                    settings: {
                        slidesToShow: 3
                    }
                }, {
                    breakpoint: 900,
                    settings: {
                        slidesToShow: 2
                    }
                }]
            })
        },
        productEp2: function () {
            $(window).width() < 640 ? ($(".home-prateleira .prateleira-categoria ul").css("grid-template-columns", "1fr"), $(".home-prateleira .prateleira-categoria ul li").css("margin", "5px"), $(".home-prateleira .prateleira-categoria ul").slick({
                slidesToShow: 2,
                slidesToScroll: 1,
                arrows: !0,
                autoplay: !1,
                autoplaySpeed: 3e3,
                dots: !1,
                infinite: !1,
                prevArrow: "",
                nextArrow: '<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" transform="translate(0 0.655273)" fill="black"/><path d="M17.58 28.725L16.87 28.015L24.18 20.715L16.76 13.295L17.47 12.585L25.59 20.715L17.58 28.725Z" fill="white"/></svg>'
            }), $(".home-collection-vertical .prateleira-categoria ul").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                vertical: !1,
                arrows: !0,
                autoplay: !1,
                autoplaySpeed: 8e3,
                dots: !1,
                infinite: !0,
                prevArrow: "",
                nextArrow: '<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" transform="translate(0 0.655273)" fill="black"/><path d="M17.58 28.725L16.87 28.015L24.18 20.715L16.76 13.295L17.47 12.585L25.59 20.715L17.58 28.725Z" fill="white"/></svg>',
                responsive: [{
                    breakpoint: 1080,
                    settings: {
                        slidesToShow: 1,
                        dots: !0,
                        arrows: !1
                    }
                }]
            })) : $(".home-collection-vertical .prateleira-categoria ul").slick({
                slidesToShow: 2,
                slidesToScroll: 1,
                vertical: !0,
                arrows: !0,
                autoplay: !1,
                autoplaySpeed: 8e3,
                dots: !1,
                infinite: !1,
                prevArrow: '<svg class="arrow-prev" style="transform: rotate(180deg); cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
                nextArrow: '<svg class="arrow-next" style="cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>'
            }), $(".home-collection-vertical .prateleira-categoria ul").css("opacity", 1).css("height", "auto")
        },
        bigShelfProducts: function () {
            $(".big-shelf-products").each((function () {
                var e = $(this).data("prod"),
                    o = $(this),
                    l = {
                        url: "/api/catalog_system/pub/products/search/?fq=productId:" + e,
                        method: "GET"
                    };
                $.ajax(l).success((function (e) {
                    var l, s;
                    1 === e.length && (l = o, s = e[0], $(l).html('\n        <div class="big-shelf-products__image">\n          <a href="'.concat(s.link, '">\n            <img src="').concat(s.items[0].images[0].imageUrl, '" width="164" alt="').concat(s.productName, '" />\n          </a>\n        </div>\n        <div class="big-shelf-products__infos">\n            <h4>').concat(s.productName, '</h4>\n            <p>White, Rose-Gold Tone Plated</p>\n            <p class="big-shelf-products__price">\n            ').concat(s.items[0].sellers[0].commertialOffer.Price.toLocaleString("pt-br", {
                        style: "currency",
                        currency: "BRL"
                    }), '\n            </p>\n            <a href="').concat(s.link, '">comprar agora <img src="/arquivos/seta-botao.png?v=637777873201630000" /></a>\n        </div>\n      ')))
                }))
            })), this.homeCollectionBigShelf()
        }
    };
$doc.ready((function () {
    newSwarovskilp1.init()
}));
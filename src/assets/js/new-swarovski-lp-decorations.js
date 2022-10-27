var $doc = $(document);
var $win = $(window);

var newSwarovskilp1 = {
  init: function () {
    this.productEp();
    this.productEp2();
    this.slideBanner();
    this.carrosselColecao();
  },
  productEp: function () {
    $('.prateleira.vitrine > ul').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 8000,
      dots: true,
      infinite: true
    });
  },
  carrosselColecao:function(){
    if($(window).width() < 600) {
    $(".prateleira-categoria ul").css("grid-template-columns", "1fr");
    $(".prateleira-categoria ul li").css("margin", "5px");
    $('.prateleira-categoria ul').slick({
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        dots: false,
        infinite: false,
      })
    }
  },
  slideBanner: function () {
    $('.stage-new-slide').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      autoplay: true,
      autoplaySpeed: 3000,
      dots: false,
      infinite: false,

      responsive: [
        {
          breakpoint: 1080,
          settings: {
            arrows: false,
            dots: true
          }
        },
      ]

    });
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
}
}

$doc.ready(function () {
  newSwarovskilp1.init();
})
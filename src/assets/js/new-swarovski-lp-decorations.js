var $doc = $(document);
var $win = $(window);

var newSwarovskilp1 = {
  init: function () {
    this.productEp();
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
  }
}

$doc.ready(function () {
  newSwarovskilp1.init();
})
var $doc = $(document);
var $win = $(window);

var newSwarovskiDazed = {
  init: function () {
    this.slideBanner();
  },
  slideBanner: function () {
    $('.stage-new-slide').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 3000,
      dots: true,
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
  newSwarovskiDazed.init();
})
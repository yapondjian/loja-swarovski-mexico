var $doc = $(document);
var $win = $(window);

var newSwarovskiBrandlp = {
  init: function () {
    this.slideBanner();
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
  newSwarovskiBrandlp.init();
})
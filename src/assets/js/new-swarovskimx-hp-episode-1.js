var $doc = $(document);
var $win = $(window);

var newSwarovskiHomeEpisode = {
  init: function () {
    this.slideBanner();
  },
  slideBanner: function () {
    $('.home-banners--content--img.slide').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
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
  newSwarovskiHomeEpisode.init();
})
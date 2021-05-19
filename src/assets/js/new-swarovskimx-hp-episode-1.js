var $doc = $(document);
var $win = $(window);

var newSwarovskiHomeEpisode = {
  init: function () {
    this.slideBanner();
    this.slickPromotionCarousel();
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
  },
  slickPromotionCarousel: function () {
    if (window.location.hash == "#DEV-3727"){
      $('.home-stories.promotionalCampaign').show();
      console.log("DEV 3727");
    }

    $('.home-stories.promotionalCampaign').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      autoplay: true,
      autoplaySpeed: 8000,
      dots: true,
      infinite: true
    });
  
  },
}

$doc.ready(function () {
  newSwarovskiHomeEpisode.init();
})
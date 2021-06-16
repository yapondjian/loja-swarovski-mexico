var $doc = $(document);
var $win = $(window);

var newSwarovskiHomeEpisode = {
  
  slickCarouselSection02: function () {
    $('.sy-instant__wonder-two .visible-desk').slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      arrows: false,
      dots: false,
      infinite: false,      
    });
    
    $('.sy-instant__wonder-two .visible-mobile').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      infinite: false,

      responsive: [
        {
          breakpoint: 1081,
          settings: {
            slidesToShow: 4,
          }
        },
        {
          breakpoint: 960,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 720,
          settings: {
            slidesToShow: 2,
          }
        },
        {
          breakpoint: 500,
          settings: {
            slidesToShow: 1,
          }
        },
      ]
    });
  },
  
  
  init: function () {
     this.slickCarouselSection02();
    
  },
}

$doc.ready(function () {
  newSwarovskiHomeEpisode.init();
})
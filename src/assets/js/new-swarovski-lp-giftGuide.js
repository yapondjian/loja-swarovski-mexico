var $doc = $(document);
var $win = $(window);

var newSwarovskilp1 = {
  init: function () {
    this.carrosselColecao();
    this.carrosselBannerVertical();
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
 

  carrosselBannerVertical:function(){
    $('.home-banners-vertical').slick({
        responsive:[
            {
                breakpoint:3000,
                settings: "unslick"
            },
            {
                breakpoint:768,
                settings:{
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: true,
                    centerPadding: '50px',
                    arrows: false,
                    autoplay: true,
                    autoplaySpeed: 5000,
                    pauseOnFocus:false,
                    pauseOnHover:false,
                    dots: true,
                    infinite: true
                }
            }
        ]
      });
  },
  
}

$doc.ready(function () {
  newSwarovskilp1.init();
})
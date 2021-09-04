var $doc = $(document);
var $win = $(window);
var newSwarovskicp = {
  init: function () {
    this.productEp();
  },
  productEp: function () {
    // $('.imageCarrosselBlock__carrossel .helperComplement').remove()
    // $('.imageCarrosselBlock__carrossel ul').slick({
    //     slidesToShow: 2,
    //     slidesToScroll: 2,
    //     vertical:true,
    //     arrows: true,
    //     autoplay: false,
    //     autoplaySpeed: 8000,
    //     dots: false,
    //     infinite: true,

    //     responsive: [
    //         {
    //           breakpoint: 768,
    //           settings: {
    //             arrows: false,
    //             dots: true,
    //             slidesToShow: 1,
    //             slidesToScroll: 1,
    //             vertical:false,
    //           }
    //         },
    //       ]
    // });
    // $('.imageCarrosselBlock__carrossel ul').css('opacity',1).css('height','auto');

    $('.prateleira.vitrine').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 8000,
        dots: true,
        infinite: true
      });
  }
}

$doc.ready(function () {
  newSwarovskicp.init();
})
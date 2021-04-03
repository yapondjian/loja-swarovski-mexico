var $doc = $(document);
var $win = $(window);

var newSwarovskiPreOrder = {
  init: function () {
    this.carousel();
  },
  carousel:function(){
    $('.pre-order-carousel-text > div > div').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: false,
      autoplaySpeed: 8000,
      dots: true,
      infinite: true
    });
  }
}

$doc.ready(function () {
  newSwarovskiPreOrder.init();
})
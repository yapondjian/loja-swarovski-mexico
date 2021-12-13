var $doc = $(document);
var $win = $(window);

var newSwarovskiHome = {
  init: function () {
    this.prateleiraHome();
  },
  prateleiraHome: function () {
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
 
}

$doc.ready(function () {
  newSwarovskiHome.init();
})
var $doc = $(document);
var $win = $(window);

var newSwarovskiPreOrder = {
  init: function () {
    this.backgroundChange();
  },
  backgroundChange: function(){
    if ($(window).width() < 1081) {
        $(window.bannerMobile).appendTo(".categoria-banner-append");
    } else {
        $(window.bannerDesktop).appendTo(".categoria-banner-append");
    }
    var imageUrl = $('.categoria-banner-append img').attr('src');
    $('.pre-order-banner').css('background-image', 'url("' + imageUrl + '")');
  }
}

$doc.ready(function () {
  newSwarovskiPreOrder.init();
})
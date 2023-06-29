var $doc = $(document);
var $win = $(window);

var newSwarovskiHome = {
  init: function () {
    // this.prateleiraHome();
    this.AttrInSeasonBanners();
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

  AttrInSeasonBanners: function () {
    const _bannerScope = document.querySelector('.--season-collection > div');
    const bannersItemScope = _bannerScope.querySelectorAll('div');
    
    for(let itemScope of bannersItemScope){
      if(itemScope.querySelector('p a[name-box]')){
        const attrValue = itemScope.querySelector('p a[name-box]').getAttribute('name-box');
        const bannersVariantion = itemScope.querySelectorAll('.box-banner');
        
        for(let itemSpecific of bannersVariantion){
          itemSpecific.querySelector('a').setAttribute('name-box', attrValue);
        }
      }
    }
  }
 
}

$doc.ready(function () {
  newSwarovskiHome.init();
})
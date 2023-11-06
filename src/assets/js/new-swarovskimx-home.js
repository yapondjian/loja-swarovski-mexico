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
    const bannerScope = document.querySelector('.--season-collection > div');
    if (bannerScope) {
      const bannersItemScope = bannerScope.querySelectorAll('div');
  
      for (let itemScope of bannersItemScope) {
        const nameBoxLink = itemScope.querySelector('p a[name-box]');
        if (nameBoxLink) {
          const attrValue = nameBoxLink.getAttribute('name-box');
          const bannersVariantion = itemScope.querySelectorAll('.box-banner');
  
          for (let itemSpecific of bannersVariantion) {
            const aTag = itemSpecific.querySelector('a');
            if (aTag) {
              aTag.setAttribute('name-box', attrValue);
            }
          }
        }
      }
    }
  }
}

$doc.ready(function () {
  newSwarovskiHome.init();
})
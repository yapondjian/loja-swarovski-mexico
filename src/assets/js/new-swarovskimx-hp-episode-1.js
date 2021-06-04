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
    //local de ambiente para testes
    if (window.location.hash == "#DEV-3727"){
      $('.promotionalCampaign-activation_items .zero').text("Ativo");
    }

    //IF's criados para o CS controlar remotamente o Carrossel sem que o mesmo bugue//
    if ($('.promotionalCampaign-activation_items .zero').text() == "Ativo"){
      $('.home-stories.promotionalCampaign').show();
    }

    if ($('.promotionalCampaign-activation_items .one').text() != "Ativo"){
      $('.home-stories.promotionalCampaign .home-stories--content.one').remove();
    }

    if ($('.promotionalCampaign-activation_items .two').text() != "Ativo"){
      $('.home-stories.promotionalCampaign .home-stories--content.two').remove();
    }

    if ($('.promotionalCampaign-activation_items .three').text() != "Ativo"){
      $('.home-stories.promotionalCampaign .home-stories--content.three').remove();
    }

    if ($('.promotionalCampaign-activation_items .four').text() != "Ativo"){
      $('.home-stories.promotionalCampaign .home-stories--content.four').remove();
    }

    //Slick aplicado depois da remoção dos itens que não estão ativos//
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
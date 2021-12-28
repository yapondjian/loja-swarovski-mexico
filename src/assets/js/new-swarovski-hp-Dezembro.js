var $doc = $(document);
var $win = $(window);

var newSwarovskiHomeEpisode = {
  init: function () {
    this.slideBanner();
    this.slickPromotionCarousel();
    this.productEp();
    this.carrosselColecao();
    this.productEp2();
    this.carrosselBanner();
    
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
        arrows: false,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: true
      });
  },
  carrosselBanner:function(){
    $('.home-banner--principal').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnFocus:false,
        pauseOnHover:false,
        dots: false,
        infinite: true
      });
  },
  
  productEp: function () {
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

  carrosselColecao:function(){
    $('.prateleira.vitrine').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnFocus:false,
        pauseOnHover:false,
        dots: true,
        infinite: true
      })
  },
  
  productEp2: function () {
    if($(window).width() < 600) {
      $('.home-collection-vertical .prateleira-categoria ul').slick({
        slidesToShow: 2,
        slidesToScroll: 2,
        vertical:false,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: true,
        prevArrow:'<svg class="arrow-prev" style="transform: rotate(180deg); cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
        nextArrow:'<svg class="arrow-next" style="cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
    });
    } else {
      $('.home-collection-vertical .prateleira-categoria ul').slick({
        slidesToShow: 2,
        slidesToScroll: 1,
        vertical:true,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: false,
        prevArrow:'<svg class="arrow-prev" style="transform: rotate(180deg); cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
        nextArrow:'<svg class="arrow-next" style="cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
    });
    }
    
    $('.home-collection-vertical .prateleira-categoria ul').css('opacity',1).css('height','auto');
  }
  


  
}

$doc.ready(function () {
  newSwarovskiHomeEpisode.init();
})
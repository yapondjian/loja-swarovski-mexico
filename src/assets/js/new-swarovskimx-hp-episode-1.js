var $doc = $(document);
var $win = $(window);

var newSwarovskiHomeEpisode = {
  init: function () {
    this.slideBanner();
    this.slickPromotionCarousel();
    this.youtube();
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
  youtube: function () {
    var player;
    window.YT.ready(function () {
      player = new window.YT.Player("player", {
        height: "390",
        width: "640",
        videoId: "J3Tf1083PRU",
        playerVars: {
          mute: 1,
          autoplay: 1,
          playsinline: 1,
          controls: 0,
          autohide: 2,
          wmode: "opaque",
          showinfo: 0,
          loop: 1,
          rel: 0,
          version: 3,
          iv_load_policy: 3,
          showsearch: 0,
          modestbranding: 1,
          theme: 'dark',
          playlist: "J3Tf1083PRU"
        },
        events: {
          onReady: onPlayerReady,
          onStateChange: onPlayerStateChange
        }
      });
    });

    function onPlayerReady(event) {
      event.target.playVideo();
    }

    function onPlayerStateChange(event) {
      if (event.data == YT.PlayerState.PLAYING) {

      }
    }
  }
}

$doc.ready(function () {
  newSwarovskiHomeEpisode.init();
})
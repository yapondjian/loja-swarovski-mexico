var $doc = $(document);
var $win = $(window);

var newSwarovskiCollection = {
  init: function () {
    this.productEp();
    this.youtube();
    this.carrosselBanner();
    // this.carrosselColecao();
    this.carrosselBannerFullPage();
    this.carrosselBannerVertical();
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
  carrosselColecao: function () {
    $('.prateleira.vitrine').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 5000,
      pauseOnFocus: false,
      pauseOnHover: false,
      dots: true,
      infinite: true
    })
  },
  carrosselBanner: function () {
    $('.collection-banner--principal').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 5000,
      pauseOnFocus: false,
      pauseOnHover: false,
      dots: false,
      infinite: true
    });
  },
  carrosselBannerFullPage: function () {
    $('.slider-banner--fullpage').each(function (index) {
      $(this).html(`
        <div class="slider-banner--fullpage--header" data-element="${index}">
          <div class="slider-banner--fullpage--controller"></div>
        </div>
        <section class="slider-banner--fullpage--slider" data-element="${index}"></section>
      `)
    });

    if (window.tituloFullPage) {
      $('<h1 class="slider-banner--fullpage--title"></h1>').prependTo('.slider-banner--fullpage--header[data-element="0"]')
      $('.slider-banner--fullpage--header[data-element="0"] .slider-banner--fullpage--title').text(window.tituloFullPage)
    }
    window.bannersFullPage.forEach((el) => {
      $(`<div class="slider-banner--fullpage--slider-item">
                <img src="https://${location.host}/arquivos/${el.imagemFullPage}"/>
                <h3 class="slider-banner--fullpage--subtitle">${el.subTituloFullPage}</h3>
                <div class="slider-banner--fullpage--text">
                    <p>${el.textoFullPage}</p>
                    <div class="slider-banner--fullpage--link">
                        <a href="${el.linkFullPage}">${el.linkTextFullPage}</a>
                    </div>
                </div>
            </div>`).appendTo('.slider-banner--fullpage--slider[data-element="0"]')
    })

    if (window.tituloFullPage2) {
      $('<h1 class="slider-banner--fullpage--title"></h1>').prependTo('.slider-banner--fullpage--header[data-element="1"]')
      $('.slider-banner--fullpage--header[data-element="1"] .slider-banner--fullpage--title').text(window.tituloFullPage2)
    }
    window.bannersFullPage2.forEach((el) => {
      $(`<div class="slider-banner--fullpage--slider-item">
              <img src="https://${location.host}/arquivos/${el.imagemFullPage}"/>
              <h3 class="slider-banner--fullpage--subtitle">${el.subTituloFullPage}</h3>
              <div class="slider-banner--fullpage--text">
                  <p>${el.textoFullPage}</p>
                  <div class="slider-banner--fullpage--link">
                      <a href="${el.linkFullPage}">${el.linkTextFullPage}</a>
                  </div>
              </div>
          </div>`).appendTo('.slider-banner--fullpage--slider[data-element="1"]')
    })

    if (window.tituloFullPage3) {
      $('<h1 class="slider-banner--fullpage--title"></h1>').prependTo('.slider-banner--fullpage--header[data-element="2"]')
      $('.slider-banner--fullpage--header[data-element="2"] .slider-banner--fullpage--title').text(window.tituloFullPage3)
    }
    window.bannersFullPage3.forEach((el) => {
      $(`<div class="slider-banner--fullpage--slider-item">
            <img src="https://${location.host}/arquivos/${el.imagemFullPage}"/>
            <h3 class="slider-banner--fullpage--subtitle">${el.subTituloFullPage}</h3>
            <div class="slider-banner--fullpage--text">
                <p>${el.textoFullPage}</p>
                <div class="slider-banner--fullpage--link">
                    <a href="${el.linkFullPage}">${el.linkTextFullPage}</a>
                </div>
            </div>
        </div>`).appendTo('.slider-banner--fullpage--slider[data-element="2"]')
    })



    $('.slider-banner--fullpage--slider').each(function () {
      $(this).slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '100px',
        arrows: true,
        appendArrows: $(this).parent().find('.slider-banner--fullpage--controller'),
        prevArrow: '<button type="button" class="slick-prev"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
        nextArrow: '<button type="button" class="slick-next"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
        autoplay: true,
        autoplaySpeed: 6000,
        pauseOnFocus: true,
        pauseOnHover: true,
        dots: false,
        infinite: true,

        responsive: [{
          breakpoint: 768,
          settings: {
            centerPadding: '30px'
          }
        }]
      });
    });
  },

  carrosselBannerVertical: function () {
    $('.collection-banners-vertical').slick({
      responsive: [{
          breakpoint: 3000,
          settings: "unslick"
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            centerMode: true,
            centerPadding: '50px',
            arrows: false,
            autoplay: true,
            autoplaySpeed: 5000,
            pauseOnFocus: false,
            pauseOnHover: false,
            dots: true,
            infinite: true
          }
        }
      ]
    });
  },
  youtube: function () {
    var player;
    window.YT.ready(function () {
      player = new window.YT.Player("player", {
        height: "390",
        width: "640",
        videoId: "T3KO8UbIHP8",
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
          playlist: "T3KO8UbIHP8"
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
  newSwarovskiCollection.init();
})
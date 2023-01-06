var $doc = $(document);
var $win = $(window);

var newSwarovskiHomeDecor = {
  init: function () {
    this.productEp();
    this.productEp2();
    this.productEp3();
    this.carrosselBannerFullPage();
    this.carrosselColecao();
    this.carrosselBanner();
  },
  productEp: function () {
    if ($win.width() < 540) {
      $('.home-prateleira .prateleira-categoria.vitrine > ul').slick({
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 8000,
        dots: false,
        infinite: true,
        prevArrow: '<svg class="arrow-prev" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="30" height="30" fill="black"/><path d="M13.1848 21.0528L12.6523 20.5203L18.1348 15.0453L12.5698 9.48025L13.1023 8.94775L19.1923 15.0453L13.1848 21.0528Z" fill="white"/></svg>',
        nextArrow: '<svg class="arrow-next" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="30" height="30" fill="black"/><path d="M13.1848 21.0528L12.6523 20.5203L18.1348 15.0453L12.5698 9.48025L13.1023 8.94775L19.1923 15.0453L13.1848 21.0528Z" fill="white"/></svg>'
      });
    } else {
      $('.home-prateleira .prateleira-categoria.vitrine > ul').slick({
        slidesToShow: 4,
        slidesToScroll: 4,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 8000,
        dots: false,
        infinite: true,
        prevArrow: '<svg class="arrow-prev" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="30" height="30" fill="black"/><path d="M13.1848 21.0528L12.6523 20.5203L18.1348 15.0453L12.5698 9.48025L13.1023 8.94775L19.1923 15.0453L13.1848 21.0528Z" fill="white"/></svg>',
        nextArrow: '<svg class="arrow-next" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="30" height="30" fill="black"/><path d="M13.1848 21.0528L12.6523 20.5203L18.1348 15.0453L12.5698 9.48025L13.1023 8.94775L19.1923 15.0453L13.1848 21.0528Z" fill="white"/></svg>'
      });
    }
  },
  productEp2: function () {
    if ($win.width() < 769) {
      $('.home-collection-vertical:not(.one-prod) .prateleira-categoria ul').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        vertical: false,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: true,
        prevArrow: '<svg class="arrow-prev home-decor" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
        nextArrow: '<svg class="arrow-next" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
      });
    } else {
      $('.home-collection-vertical:not(.one-prod) .prateleira-categoria ul').slick({
        slidesToShow: 2,
        slidesToScroll: 1,
        vertical: true,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: false,
        prevArrow: '<svg class="arrow-prev home-decor" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
        nextArrow: '<svg class="arrow-next" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
      });
    }
    
    $('.home-collection-vertical .prateleira-categoria ul').css('opacity', 1).css('height', 'auto');
  },
  productEp3: function () {
    if ($win.width() < 769) {
      $('.home-collection-vertical.one-prod .prateleira-categoria ul').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        vertical: false,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: true,
        prevArrow: '<svg class="arrow-prev home-decor" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
        nextArrow: '<svg class="arrow-next" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
      });
    } else {
      $('.home-collection-vertical.one-prod .prateleira-categoria ul').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        vertical: true,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: false,
        prevArrow: '<svg class="arrow-prev home-decor" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
        nextArrow: '<svg class="arrow-next" width="43" height="23" viewBox="0 0 43 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42.5 22L21.5 1L0.5 22" stroke="black"/></svg>',
      });
    }
    
    $('.home-collection-vertical .prateleira-categoria ul').css('opacity', 1).css('height', 'auto');
  },
  carrosselBannerFullPage: function () {

    const element = `
    <div class="slider-banner--fullpage--header">
        <div class="slider-banner--fullpage--controller"></div>
    </div>
    <section class="slider-banner--fullpage--slider"></section>
    `;

    $('.slider-banner--fullpage').html(element)
    
    if (window.tituloFullPage) {
      $('<h1 class="slider-banner--fullpage--title"></h1>').prependTo('.slider-banner--fullpage--header')
      $('.slider-banner--fullpage--title').text(window.tituloFullPage)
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
            </div>`).appendTo('.slider-banner--fullpage--slider')
        
      // if(el.subTituloFullPage){
      //     $('<h3 class="slider-banner--fullpage--subtitle"></h3>').appendTo('.slider-banner--fullpage--slider-item')
      //     $('.slider-banner--fullpage--subtitle').text(el.subTituloFullPage)
      // }
      // if(el.textoFullPage){
      //     $(' <div class="slider-banner--fullpage--text"><p></p></div>').appendTo('.slider-banner--fullpage--slider-item')
      //     $('.slider-banner--fullpage--text p').text(el.textoFullPage)
      // }
      // if(el.linkFullPage){
      //     $(' <div class="slider-banner--fullpage--link"></div>').appendTo('.slider-banner--fullpage--text')
      //     $('.slider-banner--fullpage--link').html(`<a href="${el.linkFullPage}">${el.linkTextFullPage}</a>`)
      // }
    })
    
    
    
    $('.slider-banner--fullpage--slider').slick({

      slidesToShow: 1,
      slidesToScroll: 1,
      centerMode: true,
      centerPadding: '100px',
      arrows: true,
      appendArrows: '.slider-banner--fullpage--controller',
      prevArrow: '<button type="button" class="slick-prev"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
      nextArrow: '<button type="button" class="slick-next"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
      autoplay: true,
      autoplaySpeed: 6000,
      pauseOnFocus: true,
      pauseOnHover: true,
      dots: false,
      infinite: true,

      responsive: [
        {
          breakpoint: 768,
          settings: {
            centerPadding: '30px'
          }
        }
      ]
        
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
    $('.home-banner--principal').slick({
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
};
$doc.ready(function () {
  newSwarovskiHomeDecor.init();
});
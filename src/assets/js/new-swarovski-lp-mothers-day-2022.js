var $doc = $(document);
var $win = $(window);

var newSwarovskilp1 = {
  init: function () {
    this.productEp();
    this.youtube();
    this.carrosselBanner();
    this.carrosselColecao();
    this.productEp2();
    this.mountIframeVideo();
    this.addActiveHeader();
    this.carrosselSlideBigPhoto();
    
    this.carrosselMostPopular();
    setTimeout(() => {
    }, 2000);
    // this.carrosselBannerFullPage();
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
  youtube: function () {
    var player;
    window.YT.ready(function () {
      player = new window.YT.Player("player", {
        height: "390",
        width: "640",
        videoId: "VyDnk4_PG5g",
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
          playlist: "VyDnk4_PG5g"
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
  },
  carrosselBannerFullPage:function(){

    const element = `
    <div class="slider-banner--fullpage--header">
        <div class="slider-banner--fullpage--controller"></div>
    </div>
    <section class="slider-banner--fullpage--slider"></section>
    `;

    $('.slider-banner--fullpage').html(element)
    
    if(window.tituloFullPage){
        $('<h1 class="slider-banner--fullpage--title"></h1>').prependTo('.slider-banner--fullpage--header')
        $('.slider-banner--fullpage--title').text(window.tituloFullPage)
    }
    window.bannersFullPage.forEach((el)=>{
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
        appendArrows:'.slider-banner--fullpage--controller',
        prevArrow:'<button type="button" class="slick-prev"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
        nextArrow:'<button type="button" class="slick-next"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="Layer_1" style="enable-background:new 0 0 50 50;" version="1.1" viewBox="0 0 50 50" xml:space="preserve"><g id="Layer_1_1_"><polygon points="26,49 26,5.414 32.293,11.707 33.707,10.293 25,1.586 16.293,10.293 17.707,11.707 24,5.414 24,49  "/></g></svg></button>',
        autoplay: true,
        autoplaySpeed: 6000,
        pauseOnFocus:true,
        pauseOnHover:true,
        dots: false,
        infinite: true,

        responsive:[
            {
                breakpoint:768,
                settings:{
                    centerPadding: '30px'
                }
            }
        ]
        
      });
  },
  homeCollectionBigShelf:function(){
    $(".js-big-caroussel").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnFocus:true,
        pauseOnHover:true,
        dots: false,
        infinite: true,
        responsive:[
          {
            breakpoint:992,
            settings:{
              arrows: false,
              dots: true
            }
          }
        ]
      })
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
  carrosselBanner:function(){
    $('.home-banner--principal, .home-banner--principal--lp').slick({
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
  carrosselMostPopular:function(){
    $('.home-prateleira ul').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnFocus:false,
        pauseOnHover:false,
        dots: false,
        infinite: true,
        responsive:[
          {
            breakpoint: 1020,
            settings:{
              slidesToShow: 3
            }
          },
          {
            breakpoint: 900,
            settings:{
              slidesToShow: 2
            }
          }
        ]
      });
  },
  productEp2: function () {
    if($(window).width() < 640) {
        $(".home-prateleira .prateleira-categoria ul").css("grid-template-columns", "1fr");
        $(".home-prateleira .prateleira-categoria ul li").css("margin", "5px");
        $('.home-prateleira .prateleira-categoria ul').slick({
            slidesToShow: 2,
            slidesToScroll: 1,
            arrows: true,
            autoplay: false,
            autoplaySpeed: 3000,
            dots: false,
            infinite: false,
            prevArrow:'',
            nextArrow:'<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" transform="translate(0 0.655273)" fill="black"/><path d="M17.58 28.725L16.87 28.015L24.18 20.715L16.76 13.295L17.47 12.585L25.59 20.715L17.58 28.725Z" fill="white"/></svg>'
        })

        $('.home-collection-vertical .prateleira-categoria ul').slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          vertical:false,
          arrows: true,
          autoplay: false,
          autoplaySpeed: 8000,
          dots: false,
          infinite: true,
          prevArrow:'',
          nextArrow:'<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" transform="translate(0 0.655273)" fill="black"/><path d="M17.58 28.725L16.87 28.015L24.18 20.715L16.76 13.295L17.47 12.585L25.59 20.715L17.58 28.725Z" fill="white"/></svg>',
          responsive:[
            {
              breakpoint: 1080,
              settings:{
                slidesToShow: 1,
                dots: true,
                arrows: false
              }
            }
          ]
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
  },
  carrosselSlideBigPhoto:function(){
    $('.banner-slide-big-photo').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnFocus:false,
        pauseOnHover:false,
        dots: false,
        infinite: true,
        centerMode: true,
        centerPadding: '100px',
        prevArrow:'<div class="slick-arrow slick-prev"><svg width="38" height="12" viewBox="0 0 38 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.469669 5.12494C0.176777 5.41783 0.176777 5.89271 0.469669 6.1856L5.24264 10.9586C5.53553 11.2515 6.01041 11.2515 6.3033 10.9586C6.59619 10.6657 6.59619 10.1908 6.3033 9.89791L2.06066 5.65527L6.3033 1.41263C6.59619 1.11974 6.59619 0.644863 6.3033 0.35197C6.01041 0.0590764 5.53553 0.0590763 5.24264 0.35197L0.469669 5.12494ZM38 4.90527L1 4.90527L1 6.40527L38 6.40527L38 4.90527Z" fill="black"/></svg></div>',
        nextArrow:'<div class="slick-arrow slick-next"><svg width="38" height="12" viewBox="0 0 38 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M37.5303 5.12494C37.8232 5.41783 37.8232 5.89271 37.5303 6.1856L32.7574 10.9586C32.4645 11.2515 31.9896 11.2515 31.6967 10.9586C31.4038 10.6657 31.4038 10.1908 31.6967 9.89791L35.9393 5.65527L31.6967 1.41263C31.4038 1.11974 31.4038 0.644863 31.6967 0.35197C31.9896 0.0590764 32.4645 0.0590763 32.7574 0.35197L37.5303 5.12494ZM-6.55671e-08 4.90527L37 4.90527L37 6.40527L6.55671e-08 6.40527L-6.55671e-08 4.90527Z" fill="black"/></svg></div>',
        responsive:[
          {
            breakpoint: 640,
            settings:{
              slidesToShow: 1,
              arrows: false,
              centerPadding: '20px'
            }
          }
        ]
      });
  },
  mountIframeVideo: function () {
    $(".section-video__photo img").on("click", function (e) {
      e.preventDefault()
      $(".section-video__frame").addClass("active")

      var a = $(".section-video__frame iframe").attr('src')
      $(".section-video__frame iframe").attr("src",a+"?autoplay=1")
    })
  },
  addActiveHeader: function () {
    $(".sy-header").addClass("active")
  }
}

$doc.ready(function () {
  newSwarovskilp1.init();
})
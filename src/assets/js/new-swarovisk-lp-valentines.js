var $doc = $(document);
var $win = $(window);

var newSwarovskilp1 = {
  init: function () {
    this.productEp3();
    this.productEp();
    this.youtube();
    this.carrosselBanner();
    this.carrosselColecao();
    this.productEp2();
    this.carrosselBannerFullPage();
   
    this.newsletterPopUp();
    this.pop_up_novidades();
  },
  pop_up_novidades: function() {
    
    const _container = $("#newsletter-popup")
    const _form = _container.find("form");
    const _btn_ofertas = $(".e-button");
    const _btn_fechar = $(".btn-close");
    _form .on('submit', function(e) {
      e.preventDefault();
      const firstName = $(this).find("input[type='text']").val().trim();
      const email = $(this).find("input[type='email']").val().trim();
  
      if(firstName != " " && email != " " ) {
  
        if(sendNewsLetter("NL", { firstName, email }, _form) == "success") {
          console.log("deu certo")		
        }
      }
  
    });
  
  
    _btn_ofertas.on("click", function(){
      _container.fadeOut(600);
      createCookie("pop-up-home", "true", 2);
    });
    _btn_fechar.on("click", function(){
      _container.fadeOut(600);
      createCookie("pop-up-home", "true", 2);
    });
    if(readCookie("pop-up-home") != "true") {
      _container.fadeIn(600);
    }
  
  },
 
  newsletterPopUp: function () {
    $("#e-newsletter-popup").on("submit", function (e) {
      e.preventDefault();
      e.returnValue = false;
      var emailNews = $("#e-newsletter-popup #email").val();
      if (emailNews == "") {
        alert("Rellena los campos, por favor.");
      } else {
        $("#e-newsletter-popup #email, #e-newsletter-popup #nombre, #e-newsletter-popup .e-button, #e-newsletter-popup .newsletterText, #e-newsletter-popup .newsletterText2 , #e-newsletter-popup #title-input1, #e-newsletter-popup #title-input2").hide();
        
        var nameNews = $("#e-newsletter-popup #nombre").val();
        sendNews(nameNews, emailNews);
        const body = JSON.stringify({

          n: btoa($("#nombre").val()),
          e: btoa($("#email").val()),

        })
        fetch("https://api.ifctech.com.br/supportvtex/apis-frontend/endpoints/swarovskimx/post/news.php", {
          method: "POST",
          body: body,
					headers: {
						'api-key': 'NTqsf8Ia2lKohu2YlcSjItmQybyHz4WC'
					}
        }).then(function (response) {
          $("#newsletter-popup").hide();
          console.log(response)
          if (response == 200) {
            Swal.fire("Registro hecho con éxito.");
          } else if (response == "existent") {
            Swal.fire("Correo electrónico ya registrado anteriormente.");
          } else {
            console.log('erro', response)
          }
        })
      }
    });


    $("#newsletter-popup .btn-close").click(function (event) {
      $("#newsletter-popup").fadeOut();
      return false;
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
  },
  productEp3: function () {
    if($(window).width() < 600) {
     $(".home-prateleira").addClass("home-collection-vertical");
    }
    
    
  },
  youtube: function () {
    var player;
    window.YT.ready(function () {
      player = new window.YT.Player("player", {
        height: "390",
        width: "640",
        videoId: $('.home-banner--principal--slide-video').data().video,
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
          playlist: $('.home-banner--principal--slide-video').data().video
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
  newSwarovskilp1.init();
})
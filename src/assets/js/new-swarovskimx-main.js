var $doc = $(document);
var $win = $(window);

var newSwarovskiMain = {
  init: function () {
    this.removeHelpers();
    this.threeBannersCarrossel();
    this.deleteDiscount();
    this.footerCarousel();
    this.toggleLinkRodape();
    this.submitForm()
    this.handleUTM();
    this.enableButton();
    this.removeDecimals();
    this.ativaNoScroll();
    if (window.location.host === "newswarovskimexico.vtexcommercestable.com.br" || window.location.host === "newswarovskimexico.myvtex.com") {
      this.pluginJira();
    }

    $(document).on("skuSelected", (ev, b, sku) => {
      setTimeout(() => {
        this.removeDecimals();
      }, 200);
    })
  },
  enableButton: function () {
    $(document).on('change', '.form-group input', function () {
      $(".footer-newsletter__form form button").attr("disabled", !this.checked);
    })
  },
  pluginJira: function () {
    $.ajax({
      url: "https://synapcomsolution.atlassian.net/s/d41d8cd98f00b204e9800998ecf8427e-T/8ur02a/b/23/e73395c53c3b10fde2303f4bf74ffbf6/_/download/batch/com.atlassian.jira.collector.plugin.jira-issue-collector-plugin:issuecollector-embededjs/com.atlassian.jira.collector.plugin.jira-issue-collector-plugin:issuecollector-embededjs.js?locale=pt-BR&collectorId=17c0e45e",
      type: "get",
      cache: true,
      dataType: "script"
    });
  },
  removeHelpers: function () {
    $('li.helperComplement').remove();
  },
  threeBannersCarrossel: function(){
    $('.three-banners-carrossel .container').slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      dots:true,
      arrows: true,
      prevArrow:
        '<button type="button" class="slick-prev"><svg xmlns="http://www.w3.org/2000/svg" width="31" height="59" viewBox="0 0 31 59" fill="none"> <path d="M0.675606 28.7714L-0.0314941 29.4785L29.4546 58.9646L30.1617 58.2575L0.675606 28.7714Z" fill="black"/> <path d="M29.4553 0.0432274L-0.0307617 29.5293L0.676338 30.2364L30.1624 0.750327L29.4553 0.0432274Z" fill="black"/> </svg></button>',
      nextArrow:
        '<button type="button" class="slick-next"><svg xmlns="http://www.w3.org/2000/svg" width="31" height="59" viewBox="0 0 31 59" fill="none"> <path d="M0.676338 -0.028389L-0.0307617 0.678711L29.4553 30.1648L30.1624 29.4577L0.676338 -0.028389Z" fill="black"/> <path d="M29.4546 28.8421L-0.0314941 58.3281L0.675606 59.0352L30.1617 29.5492L29.4546 28.8421Z" fill="black"/> </svg></button>',
      });
  },
  deleteDiscount: function () {
    $("body .prateleira-categoria span.saleTitle")
      .not(".alter")
      .each(function () {
        var _preco =
          $(this)
          .text()
          .split(",")[0] + "%";
        $(this).html(_preco);
        $(this).addClass("alter");
        $(this).show();
      });
  },
  footerCarousel: function () {
    if ($(window).width() < 1081) {
      $('.footer-pit-bar ul').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: true
      });
    }
  },

  toggleLinkRodape: function () {
    if ($(window).width() < 1081) {
      $('.footer-maplinks > div nav > h3').click(function () {
        $(this).closest('nav').siblings().find('h3').removeClass('atv')
        $(this).toggleClass('atv');
      })
    }
  },

  validateEmail: function (email) {
    return /^[\w+.]+@\w+\.\w{2,}(?:\.\w{2})?$/.test(email);
  },

  validateForm: function () {
    let isFormValidate = true;

    if ($('#footer-news-email').val() === '') {
      isFormValidate = false;
      Swal.fire("Ingresa tu mail para continuar la compra");
    } else if (!newSwarovskiMain.validateEmail($('#footer-news-email').val())) {
      isFormValidate = false;
      Swal.fire("Por favor, complete este campo correctamente");
    }

    if (isFormValidate) {
      newSwarovskiMain.newsletter();
    }
  },

  submitForm: function () {
    $("#footer-news-form").on("submit", function (e) {
      e.preventDefault();
      newSwarovskiMain.validateForm();
      $('#footer-news-email').val('Registro hecho con éxito.');
      setTimeout(function () {
        $('#footer-news-email').val('');
      }, 3000)
    })
  },

 
  newsletter: function () {
    $("#footer-news-submit").val("enviando");

    $.post("https://gtwdev.synapcom.com.br/newsletter/newsletter_swamex.php", {
      apiemail: $("#footer-news-email").val()
    }).done(function (response) {
      var r = response.trim();
      console.log(r)
      if (r == "200") {
        Swal.fire("Registro hecho con éxito.");
      } else if (r == "existent") {
        Swal.fire("Correo electrónico ya registrado anteriormente.");
      } else {
        console.log('erro', r)
      }
    });
  },

  handleUTM: function () {
    vtexjs.checkout.getOrderForm().then(function (orderForm) {
      var utm = window.location.search
      var utm = utm.split('&')
      if (window.location.search.indexOf('utm') >= 0) {
        var source, campaign, medium, icampaign
        for (var i = 0; utm.length > i; i++) {
          if (utm[i].indexOf('source') >= 0) {
            source = utm[i]
            source = source.replace(/.*=/, '')
          } else if (utm[i].indexOf('medium') >= 0) {
            medium = utm[i]
            medium = medium.replace(/.*=/, '')
          } else if (utm[i].indexOf('campaign') >= 0) {
            campaign = utm[i]
            campaign = campaign.replace(/.*=/, '')
          } else if (utm[i].indexOf('utmi') > 0) {
            icampaign = utm[i]
            icampaign = icampaign.replace(/.*=/, '')
          } else {
            // console.log(utm[i] + ' não é utm')
          }
        }
        return vtexjs.checkout.sendAttachment('marketingData', {
          utmSource: source,
          utmMedium: medium,
          utmCampaign: campaign,
          utmiCampaign: icampaign
        });
      } else {
        function getCookie(name) {
          var nameEQ = name + "=";
          var ca = document.cookie.split(';');
          for (var i = 0; i < ca.length; i++) {
            var c = ca[i];
            while (c.charAt(0) == ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
          }
          return null;
        }
        if (getCookie('IPS')) {
          var utm = getCookie('IPS');
          var utm = utm.split('&');
          for (var i = 0; utm.length > i; i++) {
            if (utm[i].indexOf('Parceiro') >= 0) {
              source = utm[i]
              source = source.replace(/.*=/, '')
            } else if (utm[i].indexOf('Medio') >= 0) {
              medium = utm[i]
              medium = medium.replace(/.*=/, '')
            } else if (utm[i].indexOf('Campanha') >= 0) {
              campaign = utm[i]
              campaign = campaign.replace(/.*=/, '')
            } else {
              // console.log(utm[i] + ' não é utm')
            }
          }
          return vtexjs.checkout.sendAttachment('marketingData', {
            utmSource: source,
            utmMedium: medium,
            utmCampaign: campaign
          });
        }
        if (getCookie('ISICI')) {
          var utm = getCookie('ISICI');
          var utm = utm.split('&');
          for (var i = 0; utm.length > i; i++) {
            if (utm[i].indexOf('InternalCampaign') >= 0) {
              // console.log(icampaign)
              icampaign = utm[i]
              icampaign = icampaign.replace(/.*=/, '')
            } else {
              // console.log(utm[i] + ' não é utmi')
            }
          }
          return vtexjs.checkout.sendAttachment('marketingData', {
            utmiCampaign: icampaign
          });
        }
      }
    });
  },
  removeDecimals: function() {
    $(`
        .skuListPrice,
        .skuBestPrice,
        .skuBestInstallmentValue,
        .js-RemoveDecimals, 
        .bestPrice,
        .installment strong,  
        .swa-product-tile__information:not(.active) .swa-product-price--bestPrice, 
        .swa-product-tile__information:not(.active) .swa-product-price--oldPrice, 
        .swa-product-tile__information:not(.active) .swa-product-tile__information__price-installment strong
    `).each(function() {
        var valorSplit = $(this).text().trim().split(".")
        var preco = valorSplit[0]
        var precoDecimal = valorSplit[1]
    
        var renderPrice = `
            ${preco}<span style="display: none;">.${precoDecimal}</span>
        `
        
        $(this).html(renderPrice)
        $(`.swa-product-tile__information`).addClass("active")
        $(`.produto-container--info--price`).addClass("modified")
    })
  },
  formatDiscount: function () {
      $(".swa-flags__discount:not(.active)").each(function() {
          var $this = $(this)
          var value = +$this.attr("value").replace(" %", "").replace(",", ".")
          
          value != 0 ? $this.text("-"+Math.round(value)+"%").addClass("active") : null
      })
  },
  ativaNoScroll: function() {
    function showScroll() {
        document.querySelectorAll('.swa-product-shelf > ul').forEach((shelfUl, index) => {
            // console.log(this)
            if(shelfUl.getBoundingClientRect().top < (window.innerHeight - 200)) {
                shelfUl.querySelectorAll(".swa-product-tile-wrapper:not(.loaded)").forEach((shelfLi, index) => {
                    const $shelfLi = shelfLi
                    $shelfLi.classList.add("loaded");
                    $shelfLi.style.transitionDelay = (index+1)+'50ms';
                    
                    setTimeout(() => {
                        $shelfLi.style.transitionDelay = "100ms";
                    }, 1000);
                })
            };		
        })
        document.querySelectorAll('.mostrar-junto-wrapper > ul').forEach((shelfUl, index) => {
            // console.log(this)
            if(shelfUl.getBoundingClientRect().top < (window.innerHeight - 100)) {
                shelfUl.querySelectorAll("li").forEach((shelfLi, index) => {
                    const $shelfLi = shelfLi
                    $shelfLi.classList.add("loaded");
                    $shelfLi.style.transitionDelay = (index+1)+'50ms';
                    
                    $shelfLi.querySelector(".js-swa-product-tile-wrapper").classList.add("loaded");
                    $shelfLi.querySelector(".js-swa-product-tile-wrapper").style.transitionDelay = (index+1)+'50ms';
                    
                    setTimeout(() => {
                        $shelfLi.style.transitionDelay = "100ms";
                    }, 1000);
                })
            };		
        })
        document.querySelectorAll('.produto-gifbanner').forEach((item, index) => {
            if(item.getBoundingClientRect().top < (window.innerHeight - 200)) {
                item.classList.add("loaded");
                item.style.transitionDelay = (index+1)+'50ms';
            };		
        })
        document.querySelectorAll('.animate:not(.animate--slick)').forEach((item, index) => {
            if(item.getBoundingClientRect().top < (window.innerHeight - 200)) {
                item.classList.add("animated");
                item.style.transitionDelay = (index+1)+'50ms';
            }		
        })
    }
    showScroll()
    this.formatDiscount()
    this.removeDecimals();

    window.addEventListener('scroll', showScroll)
    
    setTimeout(() => {
        $(".swa-product-shelf ul:first-child .swa-product-tile-wrapper").addClass("loaded")
    }, 300);
  }
}

let newSwarovskiHeader = {
  init: function () {
    this.searchEvents()
    this.minicartEvents();
    this.alertTop();
    this.menuFixo();
    this.menuMobile();
    this.controleBannerMenu();
    this.topbarDefinitions();
  },
  menuFixo: function () {
    let headerH = $('.sy-header').height();
    
    $(window).scroll(function () {
    let alertTopH = $(".sy-popup-alert").height()
    let heightScroll = alertTopH != 0 ? alertTopH : 1;
    
    if ($(this).scrollTop() > heightScroll) {
        $('.sy-header__nav-fixed').fadeIn();
        $('body:not(.categoria):not(.productEp):not(.produto):not(.institucional) .sy-header, body.home .sy-header').addClass("opacity0");
        
        $('.categoria:not(.collection) .sy-header__logo, body.home .sy-header__logo').addClass("animation")
        $('.categoria:not(.collection) .sy-header__nav').addClass("opacity0")
      } else {
        $('.sy-header__nav-fixed').fadeOut();
        $('body:not(.categoria):not(.productEp):not(.produto):not(.institucional) .sy-header, body.home .sy-header').removeClass("opacity0");

        $('.categoria:not(.collection) .sy-header__logo, body.home .sy-header__logo').removeClass("animation")
        $('.categoria:not(.collection) .sy-header__nav').removeClass("opacity0")
      }
    });
  },
  callbackEvents: function (_this, _toggle, _remove) {
    $(window).scrollTop(0);

    _this.toggleClass('active');
    _toggle.toggleClass('active');
    _remove.removeClass('active');

    $('body, main.wrap, html').toggleClass('componente-active');

  },
  searchEvents: function () {
    $('.sy-header__nav--search, .sy-header__mobile--search, .search-2-input-container').on('click', function () {
      $(window).scrollTop(0);

      var _this = $(this);
      var _toggle = $('.render-search, .sy-header, .overlay-search');
      // var _active = $('.render-search.active');
      var _remove = $('.cart__box, .sy-header__nav--cart, .sy-header__mobile--cart');

      newSwarovskiHeader.callbackEvents(_this, _toggle, _remove)
    })

    $('.close-search').on('click', function () {
      $('.sy-header__nav--search').removeClass('active');
    })

  },
  minicartEvents: function () {
    $('.sy-header__nav--group > .sy-header__nav--cart, .sy-header__mobile--cart').on('click', function () {

      var _this = $(this);
      var _toggle = $('.cart__box, .sy-header, .overlay-minicart');
      // var _active = $('.render-search.active');
      var _remove = $('.render-search, .sy-header__nav--search, .sy-header__mobile--search');

      newSwarovskiHeader.callbackEvents(_this, _toggle, _remove)
    })
  },
  menuMobile: function () {
    if (window.innerWidth < 1081) {
      newSwarovskiHeader.menuMobileOpen();
      newSwarovskiHeader.menuMobileClose();
      newSwarovskiHeader.menuMobileNav();
    }
  },
  menuMobileOpen: function () {
    $('.sy-header__mobile--menu, .fixed-menu-mobile').on('click', function (e) {
      e.preventDefault();
      $('.sy-header__nav, .overlay-menu-mobile').fadeIn();
      $('body, main.wrap').toggleClass('menu-mobile-active');

      $('.sy-header_components div').each(function () {
        if ($(this).hasClass('active')) {
          $(this).removeClass('active');
        } else {
          $(this).find('active').removeClass('active');
        }
      })
    });
  },
  menuMobileClose: function () {
    $('.close-menu, .overlay-menu-mobile').on('click', function (e) {
      e.preventDefault();
      $('.sy-header__nav, .overlay-menu-mobile').fadeOut('fast');
      $('body, main.wrap').toggleClass('menu-mobile-active');
      $('.menu-second-level-drop, .menu-second-level-drop ').removeClass('active');
    })
  },
  menuMobileNav: function () {
    $('body').on('click', '.menu-item__first-level:not(.off), .menu-item__first-level:not(.off) a', function (e) {
      e.preventDefault();
      var drop = $(this).parent().find('.menu-second-level-drop');
      drop.toggleClass('active');
    })

    $('.menu-third-level-drop .menu-go-back').addClass("menu-go-back--third")
    $('.menu-second-level-drop .menu-go-back:not(.menu-go-back--third)').addClass("menu-go-back--secound")
    
    $('.menu-item__second-level.sub-title').on('click', function () {
      $(this).next('.menu-third-level-drop').toggleClass('active');
    })

    $('body').on('click', '.menu-second-level-drop .menu-go-back--secound', function () {
      $(this).parents('.menu-second-level-drop ').toggleClass('active');
    })

    $('body').on('click', '.menu-third-level-drop .menu-go-back--third', function (event) {
      event.preventDefault();
      $(this).parents('.menu-third-level-drop').toggleClass('active');
    })

    $('.sy-header__nav .menu-item').each(
      (k,v) => {
        if ( $(v).find('.menu-second-level-drop').length > 0 ) {
          $(v).addClass('hasSubItem');
        }
      }
    )
  },
  controleBannerMenu: function () {
    $('.menu-column.image-control').each(function () {
      if ($(this).attr('id') === 'bijuterias') {
        $(this).append(window.bannerMenuBijuterias);
      }

      if ($(this).attr('id') === 'relogios') {
        $(this).append(window.bannerMenuRelogio);
      }

      if ($(this).attr('id') === 'acessorios') {
        $(this).append(window.bannerMenuAcessorios);
      }

      if ($(this).attr('id') === 'decoracoes') {
        $(this).append(window.bannerMenuDecoracoes);
      }

      if ($(this).attr('id') === 'presentes') {
        $(this).append(window.bannerMenuPresentes);
      }

      if ($(this).attr('id') === 'colecoes') {
        $(this).append(window.bannerMenuColecoes);
      }
      if ($(this).attr('id') === 'sale') {
        $(this).append(window.bannerMenuSale);
      }
    })
  },
  alertTop: function() {
    var LOCALSTORAGE_alertTop = localStorage.getItem("swa-alertTop")

    if (LOCALSTORAGE_alertTop == null) {
        $(".sy-popup-alert__content").slideDown()
    }

    $("body").on("click", ".sy-popup-alert__close", function() {
        $(".sy-popup-alert__content").slideUp()
        localStorage.setItem("swa-alertTop", "false")
    })
  },
  topbarDefinitions: function () {
    const _topbarContext = $('.ifc-topbar')
    const closeButton = _topbarContext.find('.ifc-topbar__close');
    const carousel =  _topbarContext.find('.ifc-topbar__list');

    closeButton.on('click', () => {
      _topbarContext.addClass('--hidden');
      carousel.slick('unslick');
      // _topbarContext.remove();
    })

    carousel.slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      dots: false,
      autoplay: true,
      autoplaySpeed: 4000,
      infinite: true
    });
  }
}


let newSwarovskiLogin = {
  init: function () {
    this.ajaxLogin();
    this.setUserLogin();
    this.getLogin();
  },
  ajaxLogin: function () {
    $(window).on("closed.vtexid", function (e) {
      e.preventDefault();
      newSwarovskiLogin.setMenuLogin();
    });
  },
  getLogin: function () {
    $.ajax({
      url: "/no-cache/profileSystem/getProfile",
      type: "GET",
      success: function (user) {
        if (user.IsUserDefined == true) {
          $('.sy-header__account-login span, .sy-header__account-login span').text('Mi Cuenta')
        }
      }
    });
  },
  setUserLogin: function () {
    $('.sy-header__account-login, .sy-menu__link--account').click(function (e) {
      e.preventDefault();
      newSwarovskiLogin.setMenuLogin();
    });
  },
    setMenuLogin: function (urlReturnSuccess, urlReturnError) {
      $.ajax({
        url: "/no-cache/profileSystem/getProfile",
        type: "GET",
        success: function (user) {
        if (user.IsUserDefined == false) {
          vtexid.start({
            returnUrl: urlReturnSuccess ? location.replace(urlReturnSuccess) : "/account",
            userEmail: "",
            locale: "es-MX",
            forceReload: false
          });
          } else {
            location.replace(urlReturnError ? urlReturnError : "/account");
            return true;
          }
        }
      });
    },
  setLoginPopup: function () {
    vtexid.start();
  },
}


let newSwarovskiDataLayer = {
  init: function() {
    this.dataLayerEvent();
  },

  dataLayerEvent: function() {
    try {
      setTimeout(function(){
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          'info': {
            "user": { 
              'isLoggedIn': vtexjs.checkout.orderForm.loggedIn,        
              'clientId': vtexjs.checkout.orderForm.userProfileId,           
              'clientEmail': vtexjs.checkout.orderForm.clientProfileData != null ? vtexjs.checkout.orderForm.clientProfileData?.email : '',
            }
          },
          "event": "virtualPageview"
        });
  
      },1000);
    }catch(err) {
        console.log(err)
    }
  }
}

// $(window).on( "load", newSwarovskiHeader.init() )
$doc.ready(function () {
  newSwarovskiMain.init();
  newSwarovskiHeader.init();
  newSwarovskiLogin.init();
  newSwarovskiDataLayer.init();

  if(window.location.href.indexOf('vtex') > 0 ) {
    $('html,body').addClass('vtexHomolog');
  }
})

$doc.ajaxStop(function () {
  newSwarovskiMain.deleteDiscount();
  newSwarovskiMain.formatDiscount();
  newSwarovskiMain.removeDecimals();
});
const cookieRead = (_name) => {
	let nameEQ = _name + "=";
	let ca = document.cookie.split(';');
	for (let i = 0; i < ca.length; i++) {
		let c = ca[i];
		while (c.charAt(0) === ' ') {
			c = c.substring(1, c.length);
		}
		if (c.indexOf(nameEQ) === 0) {
			return c.substring(nameEQ.length, c.length);
		}
	}
	return null;
}

const cookieCreate = (_name, _value, _days) => {
	let d = new Date();
	d.setTime(d.getTime() + (_days * 1000 * 60 * 60 * 24));
	let expires = "expires=" + d.toGMTString();
	window.document.cookie = _name + "=" + _value + "; " + expires + ";path=/";
}

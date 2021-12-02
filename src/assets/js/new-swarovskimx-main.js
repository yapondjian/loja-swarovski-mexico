var $doc = $(document);
var $win = $(window);

var newSwarovskiMain = {
  init: function () {
    this.removeHelpers();
    this.deleteDiscount();
    this.footerCarousel();
    this.toggleLinkRodape();
    this.submitForm()
    this.handleUTM();
    this.newsletterPopUp();
    this.pop_up_novidades();
    this.enableButton();
    if (window.location.host === "newswarovskimexico.vtexcommercestable.com.br" || window.location.host === "newswarovskimexico.myvtex.com") {
      this.pluginJira();
    }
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
        fetch("https://apis-frontend-lamuutvmeq-rj.a.run.app/endpoints/swarovskimx/post/news.php", {
          method: "POST",
          body: body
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
  
  }
}

let newSwarovskiHeader = {
  init: function () {
    this.searchEvents()
    this.minicartEvents();
    this.menuFixo();
    this.menuMobile();
    this.controleBannerMenu()
  },
  menuFixo: function () {
    let headerH = $('.sy-header').height();
    $(window).scroll(function () {
      if ($(this).scrollTop() > headerH) {
        $('.sy-header__nav-fixed').show();
      } else {
        $('.sy-header__nav-fixed').hide();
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
    $('.sy-header__nav--search, .sy-header__mobile--search').on('click', function () {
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
    $('.sy-header__nav--cart, .sy-header__mobile--cart').on('click', function () {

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
    $('.menu-item__first-level:not(.off), .menu-item__first-level:not(.off) a').on('click', function (e) {
      e.preventDefault();
      var drop = $(this).parent().find('.menu-second-level-drop');
      drop.toggleClass('active');
    })

    $('.menu-item__second-level.sub-title').on('click', function () {
      $(this).next('.menu-third-level-drop').toggleClass('active');
    })

    $('.menu-second-level-drop .menu-go-back').on('click', function () {
      $(this).parents('.menu-second-level-drop ').toggleClass('active');
    })

    $('.menu-third-level-drop .menu-go-back').on('click', function (event) {
      event.preventDefault();
      $(this).parents('.menu-third-level-drop').toggleClass('active');
    })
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
    })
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
  setMenuLogin: function () {
    $.ajax({
      url: "/no-cache/profileSystem/getProfile",
      type: "GET",
      success: function (user) {
        if (user.IsUserDefined == false) {
          vtexid.start({
            returnUrl: "/account",
            userEmail: "",
            locale: "es-MX",
            forceReload: false
          });
        } else {
          window.location.href = "/account";
          return true;
        }
      }
    });
  },
  setLoginPopup: function () {
    vtexid.start();
  },
}

$doc.ready(function () {
  newSwarovskiMain.init();
  newSwarovskiHeader.init();
  newSwarovskiLogin.init();
})

$doc.ajaxStop(function () {
  newSwarovskiMain.deleteDiscount();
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

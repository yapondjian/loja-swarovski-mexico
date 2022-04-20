var $doc = $(document);
var $win = $(window);

var newSwarovskiCategory = {
  init: function () {
    this.orderby();
    this.drop();
    this.coresThumb();
    this.toggleFilter();
    this.menuClone();
    this.filterFadeInFadeOut();
    this.removeHelper();
    this.bannerTesteira();
    //this.colors();
  },
  bannerTesteira: function() {
    $('#banner-testeira').detach().appendTo('.sy-header');
    var imgs = $('.imgsBg img');

    if( $('body').width() > 768 ) {
      console.log('#1');
      $('.sy-header').css('background-image', `url('${imgs[0].src}')`);
    } else {
      console.log('#2')
      $('.sy-header').css('background-image', `url('${imgs.length > 1 ? imgs[1].src : imgs[0].src}')`);
    }
  },

  colors: function () {
    $('.prateleira-categoria.vitrine .prateleira-categoria--box-produto').each(function () {
      var _this = $(this).attr('data-product-id');
      $.ajax({
        url: "/api/catalog_system/pub/products/crossselling/similars/" + _this,
        type: 'GET',
        async: false,
        dataType: 'json',
        headers: {
          "accept": "application/json",
          "Content-Type": "application/json"

        },
        success: (data) => {
          if (data.length > 1) {
            if ($(this).find('.prateleira-categoria--colors span').length == 0) {
              $(this).find('.prateleira-categoria--colors').append('<span>' + data.length + ' colores</span>');
            }
          }
        },
        error: (error) => {
          console.error(error)
        }
      });
    })
  },
  removeSpecialCharacters: function (string) {
    if (typeof string == 'string') {
      let cleanString = string
        .replace(/Ã±/g, 'n')
        .replace(/Ã£/g, 'a')
        .replace(/Ã¡/g, 'a')
        .replace(/Ã¢/g, 'a')
        .replace(/Ãµ/g, 'o')
        .replace(/Ã³/g, 'o')
        .replace(/Ã´/g, 'a')
        .replace(/Ã§/g, 'c');

      return cleanString;
    } else {
      throw new Error('Must pass a string as parameter');
    }
  },
  removeHelper: function () {
    $('.helperComplement').remove();
  },
  orderby: function () {
    var o = $(".orderBy:eq(0) select").attr("onchange")
      , i = "";
    o = (o = o.split("href= '"))[1].split("' + 'O="),
      $(".orderBy:eq(0) option").each(function () {
        var t = $(this).text()
          , e = $(this).val()
          , s = $(this).text();
          if (s === "Melhor Desconto"){
            s = s.replace('Melhor Desconto', 'Mejor descuento');
          }
        $(this).is(":selected") && (t = "current-order",
          $(".btn-orderby .selected").text('Ordenar por')),
          i += '<li><a href="' + o[0] + "O=" + e + '" class="' + t + '">' + s + "</a></li>"
      }),
      $(".btn-orderby .selected").css("opacity", "1"),
      $(".select-orderby").html(i),
      $(".list-orderby li:eq(0) a").remove(),
      $(".list-orderby li:eq(0), .list-orderby li:eq(4)").remove(),
      $(".list-orderby li a.current-order").attr("href", "javascript:void(0);"),
      $(".list-orderby").show();
  },
  drop: function () {
    var s = [];
    $(".hover-open").hover(function () {
      var t = jQuery.data(this)
        , e = $(this);
      s[t] = setTimeout(function () {
        e.children(".drop").fadeIn(100),
          s[t] = ""
      }, 100)
    }, function () {
      var t = jQuery.data(this);
      "" != s[t] ? clearTimeout(s[t]) : $(this).children(".drop").fadeOut(0)
    }),
      $("body").on("click", ".click-open", function () {
        $(".drop").slideUp("fast"),
          $("body .click-close").addClass("click-open"),
          $("body .click-open").removeClass("click-close"),
          $(this).addClass("click-close").removeClass("click-open").next(".drop").slideDown(200).addClass("current")
      }),
      $(document).mouseup(function (t) {
        var e = $(".drop.current");
        e.is(t.target) || 0 !== e.has(t.target).length || (e.slideUp(200).removeClass("current"),
          setTimeout(function () {
            e.prev(".click-close").removeClass("click-close").addClass("click-open")
          }, 100))
      })
  },
  coresThumb: function () {
    window.setTimeout(function () {
      var filterList = document.querySelectorAll('.filtro-color .opcoes ul li');
      for (let i = 0; i < filterList.length; i++) {
        let image = '/arquivos/';
        let text = filterList[i].innerText;
        let transformedText = text.toLowerCase().split('(')[0];
        transformedText = transformedText.trim().replace(/ /g, '');
        transformedText = newSwarovskiCategory.removeSpecialCharacters(transformedText);
        transformedText += '.png';
        image += transformedText;

        filterList[i]
          .querySelector('a')
          .querySelector('i')
          .style.backgroundImage = `url(${image})`;
      }
    }, 3000);
  },
  toggleFilter: function () {
    $('#admake-advanced-filter .box-filtro .sub-titulo').click(function () {
      $(this).parent().siblings().find('div').removeClass('closed-filter');
      $(this).toggleClass('closed-filter');
    })
  },
  menuClone: function () {
    var encontrados = $('.main > p:nth-child(1) .resultado-busca-numero .value').text();
    $('<div class="header-menu--filtros"></div>').insertAfter('.sy-header');
    $('.categoria-filtros').detach().appendTo('.header-menu--filtros');
    $('.categoria-resultado--filtro').detach().appendTo('.header-menu--filtros');
  },
  filterFadeInFadeOut: function () {
    $(document).on('click', '.filter', function () {
      $('.categoria-resultado--filtro, .overlay').fadeToggle();
    })
    $(document).on('click', '.list-orderby', function () {
      if (!$('.overlay:visible').length == 0) {
        $('.categoria-resultado--filtro, .overlay').fadeOut();
      }
    })
  }
}

let newSwarovskiDataLayerCategory = {
  init: function() {
    this.dataLayerEvent();
    console.log('[DATALAYER-virtualPageview]')
  },

  dataLayerEvent: function() {
    try {
      setTimeout(function(){
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          'info': {
            "page": {
              "pagePath": window.location.pathname,        
              "pageType": 'Category',           
              "pageCategory": vtxctx.categoryName,
              "pageSubCategory": vtxctx.departmentName,
              "searchTerm": vtxctx.searchTerm
            },
          },
          "event": "virtualPageview"
        });
  
      },1000);
    }catch(err) {
        console.log(err)
    }
  }
}
var dadosEstruturados_category = {
  init: function () {
    var departmentName = vtxctx.departmentName;
    var categoryName = vtxctx.categoryName;
    var urlDepartment = window.location.pathname.split("/");
    var el = document.createElement("script");

    el.type = "application/ld+json";
    el.text = JSON.stringify({
      "@context": "https://schema.org/",
      "image":"https://www.swarovski.com.mx//arquivos/swa-mexico-logo-image.jpg",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@id": window.location.origin,
            name: "Home",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@id": window.location.origin + "/" + urlDepartment[1],
            name: departmentName,
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@id": window.location.href,
            name: categoryName,
          },
        },
      ],
    });

    document.querySelector("head").appendChild(el);
  },
};

$doc.ready(function () {
  newSwarovskiCategory.init();
  newSwarovskiDataLayerCategory.init();
  dadosEstruturados_category.init();
})

$win.load(function () {
  if ($('#ajaxBusy').length > 0) {
    $('#ajaxBusy').remove()
  }
  // newSwarovskiCategory.colors();
});

// $win.on('hashchange', function (e) {
//   setTimeout(() => {
//     newSwarovskiCategory.colors()
//   }, 2000);
// });
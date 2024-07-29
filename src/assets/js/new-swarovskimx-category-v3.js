var $doc = $(document);
var $win = $(window);

var newSwarovskiCategory = {
    init: function () {
    this.bannerTesteira();
    this.getSimilars();
    this.checkFilters();
    this.orderby();
    this.drop();
    this.coresThumb();
    this.toggleFilter();
    this.filterFadeInFadeOut();
    this.removeHelper();
    this.numberResultsProds();
    this.inputDatRelPagination();
    //this.colors();
  },
  bannerTesteira: function() {
    $('#banner-testeira').detach().appendTo('.sy-header');
    var imgs = $('.imgsBg img');

    if (!imgs[0]) {
      return false 
    }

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
      , i = ""
      , header = `
        <div class="select-orderby__header">
          <span>Filtrar por</span>
          <button class="select-orderby__close">x</button>
        </div>
      `
    o = (o = o.split("href= '"))[1].split("' + 'O="),
      $(".orderBy:eq(0) option").each(function () {
        var t = $(this).text()
          , e = $(this).val()
          , s = $(this).text();
        $(this).is(":selected") && (t = "current-order",
          $(".btn-orderby .selected").html('Ordenar por<span>: '+s+'</span>')),
          i += '<li><a href="' + o[0] + "O=" + e + '" class="' + t + '">' + s + "</a></li>"
      }),
      $(".btn-orderby .selected").css("opacity", "1"),
      $(".select-orderby").html(header+i),
      $(".list-orderby li:eq(0) a").remove(),
      $(".list-orderby li:eq(0), .list-orderby li:eq(4)").remove(),
      $(".list-orderby li a.current-order").attr("href", "javascript:void(0);"),
      $(".list-orderby").show();
  },
  checkFilters: function() {
    var header = `
      <div class="box-filtro__header">
        <span>Filtros</span>
        <button class="box-filtro__close">x</button>
      </div>
    `
    if($('body').hasClass('sale')) {
      var filtersSale = ``

      saleFilters.map(function(filter){
        var filterOptions = '';
        filter.children.map(function(children) {
          filterOptions += `<li><a href="${children.link}" title="${children.name}">${children.name}</a></li>`;
        })
        filtersSale += `<div class="box-filtro checkbox filtro-${filter.name.replace(" ","_")}">\
          <div class="sub-titulo">\
            ${`<h3>${filter.name}</h3>`}
          </div>\
          <div class="opcoes">\
            <ul>\
              ${filterOptions}\
              ${filter.link ? `<li><a href="${filter.link}" title="${filter.name}">${filter.name}</a></li>`: ""}\
            </ul>\
          </div>\
        </div>`;
      })
      $("#admake-advanced-filter").append(filtersSale)
    } else {
      $(".box-filtro").each(function() {
        var options = $(".opcoes", this).text().trim().length
        
        options == 0 ? $(this).hide() : null
        if ($("ul li", this).length <= 1 && $('.ver-filtros', this).length == 0) {
          $(this).hide()
        }    
      })
    }

    $("#admake-advanced-filter").prepend(header)
    $(".categoria-resultado--filtro").addClass("loaded")

    $("body").on("click", ".box-filtro__close", function() {
      $('.categoria-resultado--filtro, .overlay').fadeOut();
    })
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
        // $(".drop").slideUp("fast"),
          $("body .click-close").addClass("click-open"),
          $("body .click-open").removeClass("click-close"),
          $(this).addClass("click-close").removeClass("click-open").next(".drop").addClass("current")
      }),
      $(document).mouseup(function (t) {
        var e = $(".drop.current");
        e.is(t.target) || 0 !== e.has(t.target).length || (e.removeClass("current"),
          setTimeout(function () {
            e.prev(".click-close").removeClass("click-close").addClass("click-open")
          }, 100))
      })
      $("body").on("click", ".select-orderby__close", function() {
        $("body .click-close").addClass("click-open")
        $("body .click-open").removeClass("click-close")
        $("body .field-orderby").removeClass("current")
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
  // toggleFilter: function () {
  //   $('#admake-advanced-filter .box-filtro .sub-titulo').click(function () {
  //     $(this).parent().siblings().find('div').removeClass('closed-filter');
  //     $(this).toggleClass('closed-filter');
  //   })
  // },
  toggleFilter: function () {
    $("body").on("click", '#admake-advanced-filter .box-filtro .sub-titulo', function (e) {
      e.preventDefault()
      $(this).parent().siblings().find('div').removeClass('closed-filter');
      $(this).toggleClass('closed-filter');
      $(this).parent().toggleClass('closed-filter');

      if($(this).hasClass("closed-filter")) {
        $(".overlay").fadeIn();
      } else {
        $(".overlay").fadeOut();
      }
    })
    
    $("body").on("click", '.overlay', function (e) {
      $("#admake-advanced-filter .box-filtro .sub-titulo.closed-filter").trigger("click")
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
  },
  getSimilars: function() {
    $(".swa-product-tile-wrapper").each(function() {
        var $this = $(this)
        var productId = $this.attr("data-product-id")
            try {
                fetch('/api/catalog_system/pub/products/crossselling/similars/'+ productId)
                .then(res => res.json())
                .then(data => {
                    const seen = new Set();
                    const filteredArr = data.filter(el => {
                        const duplicate = seen.has(el.productId);
                        seen.add(el.productId);
                        return !duplicate;
                    });
                    countSimilars($this, filteredArr)
                })
            }
            catch (e) {
                console.error(e)
            }
    })
    
    function countSimilars(target, data) {
        var result = data.length > 1 ? data.length : ''
        result ?
            target.find(".swa-flags__colors").text(data.length+" Colores").addClass("active")
            : null
    }
  },
  numberResultsProds: function () {
    var value = $(".resultado-busca-numero:eq(1)").text()
    $(".categoria-filtros__results").text(value)
  },
  inputDatRelPagination: function() {
    $(".pages .pgCurrent").each(function() {
      $(this).prev().attr("rel", "prev")
      $(this).next().attr("rel", "next")
    })
  }
}
$doc.ready(function () {
  newSwarovskiCategory.init();
})

$win.load(function () {
  if ($('#ajaxBusy').length > 0) {
    $('#ajaxBusy').remove()
  }
  //newSwarovskiCategory.colors();
});

$win.on('hashchange', function (e) {
  setTimeout(() => {
    //newSwarovskiCategory.colors()
    newSwarovskiCategory.getSimilars();
}, 2000);
});

$doc.ajaxStop(function () {
    newSwarovskiCategory.inputDatRelPagination();
    // newSwarovskiCategory.formatDiscount();
    // newSwarovskiCategory.removeDecimals();
});
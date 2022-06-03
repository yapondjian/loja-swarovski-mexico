var $doc = $(document);
var $win = $(window);

var newSwarovskiProduct = {
  init: function () {
    this.toggleAvailable();
    this.thumbImg();
    this.addCart();
    this.menuClone();
    this.filterFadeInFadeOut();
    this.tab();
    this.toggleSpecification();
    this.CopyPaste();
    this.guiadeMedidas();
    this.dataLayerSku();
    this.dadoEstruturados();
    this.mostrarJunto();
  },
  mostrarJunto: function() {
    const htmlItemIMg = data => {

      //img 1
      var imgArray,
          imgHtml = '';

      var imgUrl = data[0].imageUrl;
      var imgId  = data[0].imageId;                    
      imgArray = imgUrl.split(imgId);
      imgId    = imgId+'-'+lazyObj.imgWidth+'-'+lazyObj.imgHeight+'';
      imgUrl   = imgArray[0]+imgId+imgArray[1];                    
      imgHtml += `<img src="${imgUrl}" class="lazed" />`;
      
      //img 2
      var dataImgLength = data.length;
      if( dataImgLength >= 2 ) {
          var imgArray2,
              imgUrl2 = dataImgLength < 4 ? data[1].imageUrl : data[3].imageUrl,
              imgId2  = dataImgLength < 4 ? data[1].imageId : data[3].imageId;

              imgArray2 = imgUrl2.split(imgId2);
              imgId2    = imgId2+'-'+lazyObj.imgWidth+'-'+lazyObj.imgHeight+'';
              imgUrl2   = imgArray2[0]+imgId2+imgArray2[1];
          imgHtml += `<div class="hover"><img src="${imgUrl2}" class="img-hover" /></div>`;
      }

      return imgHtml;
    };

    const htmlItem = data => {
      return `<li>
      <div class="prateleira-categoria--box-produto">
          <div class="prateleira-categoria--foto">
            <a href="${data.link}">
              ${htmlItemIMg(data.imgs)}
            </a>
          </div>
          
          <div class="prateleira-categoria--sale-product">
              <p class="prateleira-categoria--name-product">
                <a href="${data.link}">
                    <span class="escapedName">${data.titulo}</span>
                    <div class="prateleira-categoria--price-product">
                        ${data.oldPrice !== data.bestPrice ? `<span class="oldPrice">${formatMoney(data.oldPrice)}</span>` : '' }
                        <span class="bestPrice">${formatMoney(data.bestPrice)}</span>
                    </div>
                    <!-- div class="prateleira-categoria--price-product-installment">
                        <span class="installment">
                            ou ${data.NumberOfInstallments}x de <strong>${formatMoney(data.InstallmentValue)}</strong>
                        </span>
                    </div -->
                </a>
              </p>
          </div>
      </div>
      </li>`;
    };

    const montaPrateleira = itens => {
      var itensPrateleira = '';
      for( var i=0; i<itens.length; i++ ) {
        let filtraJuros = itens[i].items[0].sellers[0].commertialOffer.Installments.filter(element => element.InterestRate == 0 );

        let objDataItem = {};
            objDataItem.titulo = itens[i].productTitle;
            objDataItem.imgs = itens[i].items[0].images;
            objDataItem.link = itens[i].link;
            objDataItem.bestPrice = itens[i].items[0].sellers[0].commertialOffer.Price;
            objDataItem.oldPrice = itens[i].items[0].sellers[0].commertialOffer.ListPrice;
            objDataItem.NumberOfInstallments = filtraJuros.map( X => X.NumberOfInstallments ).reduce( (max, cur) => Math.max(max, cur), -Infinity );
            objDataItem.InstallmentValue = filtraJuros.filter( X => X.NumberOfInstallments == objDataItem.NumberOfInstallments )[0].Value;

        itensPrateleira += htmlItem(objDataItem);
      }
      
      $('.mostrar-junto-wrapper').html(`<div class="prateleira-categoria vitrine"><ul>${itensPrateleira}</ul></div>`);
    };

    fetch("/api/catalog_system/pub/products/crossselling/showtogether/"+skuJson.productId)
      .then(response => response.json())
      .then( jsonBody => montaPrateleira(jsonBody) );
    
      const formatMoney = (number) => {
        if (!number) return;
  
        number = (number + '').replace(',', '').replace(' ', '');
        
        let n = !isFinite(+number) ? 0 : +number,
            prec = !isFinite(+2) ? 0 : Math.abs(0),
            sep = (typeof "." === 'undefined') ? ',' : ".",
            dec = (typeof "," === 'undefined') ? '.' : ",",
            s = '',
            toFixedFix = function (n, prec) {
                let k = Math.pow(10, prec);
                return '' + Math.round(n * k) / k;
            };
  
        s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.');
        if (s[0].length > 3) {
            s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep);
        }
  
        if ((s[1] || '').length < prec) {
            s[1] = s[1] || '';
            s[1] += new Array(prec - s[1].length + 1).join('0');
        }
  
        return "$ " + s.join(dec);
      }
  },
  dadoEstruturados:function(){
    let brand, name, image, link, bestPrice, priceValidUntil, availability, description,price;
      let el = document.createElement('script');
  
      $.ajax({
        url: '/api/catalog_system/pub/products/search/?fq=productId:' + skuJson_0.productId
      }).then(function (data) {
        name = data[0].productName;
        brand = data[0].brand;
        image = data[0].items[0].images[0].imageUrl;
        link = data[0].link;
        console.log(link)
        availability = data[0].items[0].sellers[0].commertialOffer.AvailableQuantity;
        description = $('.productDescription').text();
  
        priceValidUntil = data[0].items[0].sellers[0].commertialOffer.PriceValidUntil;
        if (priceValidUntil) {
          console.log("teste1")
          priceValidUntil = priceValidUntil.split(':').slice('0', '1').toString();
        }
  
        (data[0].items).forEach(function (item, value) {
          console.log("teste2")   
          price = item.sellers[0].commertialOffer.PriceWithoutDiscount
          console.log(price,"teste2") 
          console.log(price,"teste322")
          if (price > 0) {
            bestPrice = price;
          }
        })
  
        el.type = 'application/ld+json';
        el.text = JSON.stringify({
          "@context": "http://schema.org",
          "@type": "Product",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5",
            "reviewCount": "1"
          },
          "description": description,
          "name": name,
          "image": image,
          "brand": brand,
          "itemCondition": "http://schema.org/NewCondition",
          "offers": {
            "@type": "Offer",
            "url": link,
            "availability": "https://schema.org/InStock",
            "price": bestPrice,
            "priceValidUntil": priceValidUntil,
            "priceCurrency": "BRL",
            "itemCondition": "http://schema.org/NewCondition"
          }
        });
  
        document.querySelector('head').appendChild(el);
      });
      console.log("teste")
  },
  toggleAvailable: function () {
    if ($(window).width() > 767) {
      $(document).on('click', '.title-selection', function () {
        $('.produto-container--info--color-selection-box-item').slideToggle();
      })
    }
  },
  thumbImg: function () {
    if ($(window).width() < 768) {
      var _this = this;
      var initialSlide;
      $('.thumbs').find('li').last().remove();
      $('.thumbs li').each(function () {
        //image link
        var newImage = $(this).find('img').attr('src').replace('-120-120', '-600-600');
        $(this).find('img').attr('src', newImage)
        //zoom link
        var newZoom = $(this).find('a').attr('zoom').replace('-1000-1000', '-1200-1200');
        $(this).find('a').attr('zoom', newZoom)
      })
      setTimeout(() => {
        var _imgSingle = $('.image-zoom').attr('href').replace('-1000-1000', '-1200-1200');
        var _imgSingle900 = $('.image-zoom').attr('href').replace('-1000-1000', '-900-900');
        var _imgMain = $('#image-main').attr('src')
        if ($('ul.thumbs-cloned li').length == 0) {
          $('.thumbs-cloned')
            .html('<li><a id="botaoZoom" href="javascript:void(0);" title="Zoom"rel="' + _imgMain + '"zoom="' + _imgSingle + '" class="ON"><img src="' + _imgSingle900 + '"></a></li>')
        }
      }, 1000);
      $('.thumbs').clone().insertAfter('.thumbs').addClass('thumbs-cloned').removeClass('thumbs');
      $('.thumbs').remove();
      $('.thumbs-cloned').fadeIn();
      $('#show > .thumbs-cloned').find('li').each(function (i, item) {
        $(this).attr('data-index', i);
      });
      $('body').on('click', '#show > .thumbs-cloned li', function () {
        var zoomImage = $(this).find('#botaoZoom').attr('zoom');
        initialSlide = $(this).attr('data-index');
        if (zoomImage.length > 0) {
          _this.newZoom(zoomImage, $(this), initialSlide);
        }
      });
      _this.removeZoom();
      //carrega carrossel
      $('.thumbs-cloned').each(function () {
        $(this).not('.slick-initialized').slick({
          dots: true,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          infinite: false,
        });
      })
      $('body').on('click', '.slick-active img', function () {
        var linkZoom = $(this).parent().attr('zoom');
        $(`<div class="zoomMobile"><img src='${linkZoom}'/></div><span class="closeZoomMobile"></span>`).insertAfter('.thumbs-cloned');
        $('.zoomMobile').css('opacity', '0');
        setTimeout(function () {
          $('.zoomMobile').scrollLeft($('.zoomMobile').width() / 2)
          $('.zoomMobile').css('opacity', '1');
        }, 400)
      });
      $('body').on('click', '.closeZoomMobile', function () {
        $(this).remove();
        $('.zoomMobile').remove();
      });
    }
  },
  removeZoom: function () {
    $('body').on('click', '.closeBox', function (e) {
      e.preventDefault();
      $('.boxZoom').remove();
    });
  },
  addCart: function () {
    $('.buy-button.buy-button-ref').click(function (event) {
      event.preventDefault();

      var skuAttr = document.querySelector('.buy-button.buy-button-ref').getAttribute('href').indexOf('sku=');
      var hasSku = skuAttr != -1;

      if (hasSku) {
        var btnLink = document.querySelector('.buy-button.buy-button-ref').getAttribute('href');
        btnLink = btnLink.split('&qty');
        btnLink = btnLink[0].split('sku=');

        var skuId = parseInt(btnLink[1]);

        // console.log(skuId)
        // console.log(_this.id)

        //controle adiciona no carrinho
        App.$refs.cart.addSkuToCart({
          'idSKU': skuId,
          'qnty': '1',
          'seller': '1'
        }, function (response) {

          Swal.fire({
            icon: 'success',
            text: 'Producto agregado al carrito!',
            timer: 2000
          });

          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            'event': 'AddToCart',
            'currencyCode': 'MXN',
            'products': [{
              'name': skuJson_0.skus[0].skuname,
              'id': skuId,
              'price': skuJson_0.skus[0].bestPriceFormated,
              'brand': 'Swarovski',
              'quantity': 1
            }]
          });

        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Por favor, seleccione el tamaño.',
          timer: 2000
        });
      }
    });
  },

  tab: function () {
    $(".tab").on("click", function (evt) {
      evt.preventDefault();
      $(this).toggleClass("active");
      $(this).siblings().removeClass("active");
      var sel = this.getAttribute("data-toggle-target");
      $(".tab-content").removeClass("active").filter(sel).addClass("active");
    });
  },
  menuClone: function () {
    $('.sy-header').append('<div class="header-menu--filtros"></div>')
    $('.produto-container--descricao').detach().appendTo('.header-menu--filtros');
  },
  filterFadeInFadeOut: function () {
    $(document).on('click', '.produto-container--info--size-selection-links p + p', function () {
      $('.produto-container--descricao, .overlay').fadeToggle();
    })
    $(document).on('click', '.produto-container--descricao--button p + p', function () {
      $('.produto-container--descricao, .overlay').fadeToggle();
    })
  },
  toggleSpecification: function () {
    $('.produto-description-shipping h2').click(function () {
      $(this).closest('div').siblings().find('h2').removeClass('atv');
      $(this).toggleClass('atv');
    })
  },
  CopyPaste: function () {
    // var copyShipping = $('td.value-field.Frete-e-Devolucao').text();
    // var copyCare = $('.value-field.Garantia-e-Cuidados').text();

    $.ajax({
      url: '/api/catalog_system/pub/products/search/?fq=productId:' + skuJson_0.productId
    }).then(function (data) {
      console.log(data, "data")
      if (data[0]) {
        var copyShipping = data[0]["Envíos y devoluciones"] ? data[0]["Envíos y devoluciones"] : "--";
        var copyCare = data[0]["Cuidados con los produtos"] ? data[0]["Cuidados con los produtos"] : "--";
        var reference = data[0].items[0].referenceId[0].Value;
        var tamano = data[0]["Tamaños y medidas"] ? data[0]["Tamaños y medidas"] : "--";
        var copyEspc = `<br /><br/>Referencia: ${reference}<br /><br/>Color: ${data[0].Color ? data[0].Color : "--"}
        <br /><br/>Material: ${data[0].Material ? data[0].Material : "--"}<br /><br/>Tamaños y medidas: ${tamano}`;

        $('.produto-description-shipping-frete').html(copyShipping);
        $('.produto-description-shipping-garantia').html(copyCare);
        $('.productDescription').each(function () {
          $(this).append(copyEspc);
        })
      }
    })
  },
  guiadeMedidas: function () {
    if ((vtxctx.categoryName == "Anillos") || (vtxctx.categoryName == "Collares y Colgantes") || (vtxctx.categoryName == "Pulseras")) {
      $('.produto-container--info--size-selection-links p+p').show();
    } else {
      $('.produto-container--info--size-selection-links p+p').hide();
    }
  },
  discount: function () {
    $('.skuListPrice').each(function () {
      let oldPrice = parseFloat($(this).text().replace(',', '').trim().split('$')[1]);
      let newPrice = parseFloat($(this).parents('.descricao-preco').find('.skuBestPrice').text().replace(',', '').trim().split('$')[1]);
      let percentage = parseFloat(((oldPrice - newPrice) / oldPrice) * 100);
      percentage = Math.round(percentage);
      $('<div class="percentage">-' + percentage + '% |</div>').insertBefore($(this));
    });
  },
  changeFormatPrice: function (element) {
    var element = element.first().text();
    var priceFormat = element;
    priceFormat = priceFormat.replace(/\..*/g, "");
    return priceFormat;
  },
  ganttEach: function () {
    $(".productPrice").each(function () {
      $(this).find(".skuListPrice").html(newSwarovskiProduct.changeFormatPrice($(this).find(".skuListPrice")));
      $(this).find(".skuBestPrice").html(newSwarovskiProduct.changeFormatPrice($(this).find(".skuBestPrice")));
    });
  },
  dataLayerSku : function () {
    for (var i = 0; i < skuJson.skus.length; i++){
      let disp = !skuJson.skus[i].available ? 'unavailable' : 'available';
      let skuID = skuJson.skus[i].sku;
      let skuName = skuJson.skus[i].skuname;
      let bestPrice = skuJson.skus[i].bestPriceFormated;
      bestPrice = bestPrice.replace('R$ ', '').replace(',','.');
      $.ajax({
        url: '/api/catalog_system/pub/products/search?fq=skuId:'+skuID
      }).then(function (data) {
        let qtd = data[0].items[0].sellers[0].commertialOffer.AvailableQuantity;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          'event':'productView',
          'skuID': skuID,
          'disponibilidade': disp,
          'quantidadeDisponivel': qtd,
          'skuName': skuName
        });
        window.dataLayer.push({
          event: 'productDetail',
          ecommerce: {
            detail: {
              products: [{
                'id': skuID,
                'name': skuName,
                'price': bestPrice,
                'disponibility': disp,
                'availableProducts': qtd,
                'brand': 'Swarovski',
              }]
            }
          }
        });
      })
    }
  },
}

$doc.ready(function () {
  newSwarovskiProduct.init();
})

$doc.ajaxStop(function () {
  newSwarovskiProduct.ganttEach();
});

$win.load(function () {
  newSwarovskiProduct.discount();
})
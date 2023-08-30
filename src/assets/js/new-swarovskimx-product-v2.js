var $doc = $(document);
var $win = $(window);
class Product {
    constructor() {
        let self = this
        this.showTogether = []
        this.getProductData();
        this.addCart();
        this.menuClone();
        this.filterFadeInFadeOut();
        this.tabs();
        this.tab();
        this.toggleSpecification();
        this.guiadeMedidas();
        this.dataLayerSku();
        this.discount();
        this.slickDefault('.prateleira-categoria > ul:not(.slick-initialized)');
        this.setNameBox()
        // this.ativaNoScroll();

        window.addEventListener('scroll', this.showScroll)


        $(document).on("skuSelected", (ev, b, sku) => {
            setTimeout(() => {
                this.discount();
            }, 200);
        })
    }
    getProductData() {
        try {
            fetch('/api/catalog_system/pub/products/search/?fq=productId:' + skuJson.productId)
            .then(res => {
                if (res.ok) return res.json()
                throw Error()
            })
            .then(data => {
                this.data = data[0]

                if (window.location.search.indexOf("=console") > 0) {
                    console.log("🚀 ~ file: new-swarovski-product-v2.js ~ getProductData", data[0])
                }
                
                this.productGallery()
                this.CopyPaste();
                this.getShowTogether()
            })
            .catch(console.error)
        }
        catch(error) {
            console.error(error)
        }
    }
    productGallery() {
        const listImage = [];
        this.data.items[0].images.filter(item => {
            item.imageLabel != "modelshoot" ? listImage.push(item) : listImage.unshift(item)
        })

        const productImage = {
            desktop: function() {
                $('.produto-container--image').removeClass("initMobile")
                $('.produto-container--image:not(.initDesk)').html(`
                    <div class="apresentacao">
                        <div id="show">
                            <div id="include">
                                <div class="produc-image__list">
                                    ${listImage.map((item, i) => `
                                        <div id="prod-image${i}" class="produc-image__item">
                                            ${item.imageTag.replace("#width#-#height#", '1000-1000').replace("~", '')}
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            <div class="thumbs">
                                <ul class="product-thumbs__list">
                                    ${listImage.map((item, i) => `
                                        <li>
                                            <a href="#prod-image${i}" class="product-thumbs__item">
                                                ${item.imageTag.replace("#width#-#height#", '95-95').replace("~", '')}
                                            </a>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        </div>
                    </div>
                `).addClass("initDesk")

                $('.product-thumbs__list li:first-child a').addClass('ON');
                $('.produc-image__item').hide();
                $('.produc-image__item:first').show();
        
                // Click function
                $('body').on('click', '.product-thumbs__list li a', function(e){
                    e.preventDefault()
                    if ($(this).hasClass("ON")) {
                        return false
                    }
                    $('.product-thumbs__list li a').removeClass('ON');
                    $(this).addClass('ON');
                    $('.produc-image__item').hide();
                
                    var activeTab = $(this).attr('href');
                    $(activeTab).fadeIn();
                    return false;
                });
            }, 
            mobile: function() {
                $('.produto-container--image').removeClass("initDesk")
                $('.produto-container--image:not(.initMobile)').html(`
                    <ul class="product-thumbs__list">
                        ${listImage.map((item, i) => `
                            <li>
                                <a href="#prod-image${i}" class="product-thumbs__item">
                                    ${item.imageTag.replace("#width#-#height#", '900-900').replace("~", '')}
                                </a>
                            </li>
                        `).join('')}
                    </ul>
                `)
                // console.log("listImage >>>", listImage.length > 1)
                if (listImage.length > 1) {
                    $('.produto-container--image:not(.initMobile)').addClass("initMobile").find('> ul').slick({
                        dots: true,
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        arrows: false,
                        infinite: false,
                    });
                }
            }
        }
        
        if ($win.width() >= 1080) {
            productImage.desktop()
        } else {
            productImage.mobile()
        }
        $(window).on('resize', function(){
            if ($win.width() >= 1080) {
                productImage.desktop()
            } else {
                productImage.mobile()
            }
        });
    }
    getShowTogether() {
        try {
            fetch('/api/catalog_system/pub/products/crossselling/showtogether/'+ skuJson.productId)
            .then(res => res.json())
            .then(data => {
                this.showTogether = data
                this.mountShelfShowTogether(data)
                console.log("🚀 ~ getShowTogether ~ this.showTogether", this.showTogether)

                if(data.length < 1) {
                    $(".sugestoes-prateleira").remove()
                }
            })
        }
        catch (e) {
            console.error(e)
        }
    }
    formatMoney(number){
        if (!number) return;

        number = (number + '').replace(',', '').replace(' ', '');
        
        let n = !isFinite(+number) ? 0 : +number,
            prec = !isFinite(+2) ? 0 : Math.abs(2),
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
    mountShelfShowTogether(itens) {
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
    
            itensPrateleira += this.mountShelfShowTogetherItem(objDataItem);
        }
        
        $('.mostrar-junto-wrapper').html(`
            <ul>
                ${itensPrateleira}
            </ul>
        `);

        if(itens.length < 1) {
            $(".mostrar-junto-prateleira").remove()
        }
        this.slickDefault('.prateleira-categoria > ul:not(.slick-initialized)')
    };
    mountShelfShowTogetherItem(data) {
        return `
        <li>
            <div class="swa-product-tile-wrapper js-swa-product-tile-wrapper">
                <div class="swa-product-tile js-swa-product-tile">
                    <a href="${data.link}" class="js-swa-product-tile-link">
                        <div class="prateleira-categoria--foto">
                            ${this.mountShelfShowTogetherImage(data.imgs)}
                        </div>
                    </a>
                    
                    <a href="${data.link}">
                        <div class="swa-product-tile__information active">
                            <p>
                                <span class="swa-product-tile__information__title swa-labelflex-sans--small-strong">
                                    ${data.titulo}
                                </span>
                            </p>
            
                            <div class="swa-product-tile__information__price js-swa-product-tile-price swa-label-sans--small">
                                <span class="swa-product-tile__information__price-current">
                                    ${data.oldPrice !== data.bestPrice ? `<span class="swa-product-price--oldPrice">${this.formatMoney(data.oldPrice)}</span>` : '' }
                                    <span class="swa-product-price--bestPrice">${this.formatMoney(data.bestPrice)}</span>
                                </span>
                                <span class="swa-product-tile__information__price-installment active">
                                    ou ${data.NumberOfInstallments}x de <strong>${this.formatMoney(data.InstallmentValue)}</strong>
                                </span>
                            </div>
                        </div>
                    </a>
                </div>
            
                <div class="swa-product-tile__model-shot"></div>
            </div>
        </li>`;
    };
    mountShelfShowTogetherImage(data) {
            
        //img 1
        var imgArray,
        imgHtml = '';
        
        var imgUrl = data[0].imageUrl;
        var imgId  = data[0].imageId;                    
        imgArray = imgUrl.split(imgId);
        imgId    = imgId+'-'+lazyObj.imgWidth+'-'+lazyObj.imgHeight+'';
        imgUrl   = imgArray[0]+imgId+imgArray[1];                    
        imgHtml += `<img src="${imgUrl}" class="lazed" />`;
        
        return imgHtml;
    };
    addCart() {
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
    }
    tabs() {
        $('.produto-tabs li:first-child').addClass('active');
        $('.produto-tabs-item').hide();
        $('.produto-tabs-item:first').show();

        // Click function
        $('body').on('click', '.produto-tabs-nav li', function(){
            $('.produto-tabs-nav li').removeClass('active');
            $(this).addClass('active');
            $('.produto-tabs-item').hide();
        
            var activeTab = $(this).find('a').attr('href');
            $(activeTab).fadeIn();
            return false;
        });
    }
    tab() {
        $(".tab").on("click", function (evt) {
            evt.preventDefault();
            $(this).toggleClass("active");
            $(this).siblings().removeClass("active");
            var sel = this.getAttribute("data-toggle-target");
            $(".tab-content").removeClass("active").filter(sel).addClass("active");
        });
    }
    menuClone() {
        $('.sy-header').append('<div class="header-menu--filtros"></div>')
        $('.produto-container--descricao').detach().appendTo('.header-menu--filtros');
    }
    filterFadeInFadeOut() {
        $(document).on('click', '.produto-container--info--size-selection-links p + p', function () {
            $('.produto-container--descricao, .overlay').fadeToggle();
        })
        $(document).on('click', '.produto-container--descricao--button p + p', function () {
            $('.produto-container--descricao, .overlay').fadeToggle();
        })
    }
    toggleSpecification() {
        $('.produto-description-shipping h2').click(function(){
            $(this).closest('div').siblings().find('h2').removeClass('atv');
            $(this).toggleClass('atv');
        })
    }
    CopyPaste() {
        if(this.data){
            // var copyShipping = data[0]["Envíos y devoluciones"] ? data[0]["Envíos y devoluciones"]:"--";
            // var copyCare = data[0]["Cuidados con los produtos"] ? data[0]["Cuidados con los produtos"]:"--";
            // var tamano = data[0]["Tamaño en CM"] ? data[0]["Tamaño en CM"]:"--";
            // var reference = data[0].items[0].referenceId[0].Value;
            
            var copyShipping = this.data["Envíos y devoluciones"];
            var copyCare = this.data["Cuidados con los produtos"];
            var tamanho = this.data["Tamaño en CM"] ;
            var reference = this.data.items[0].referenceId[0].Value;
            
            var copyEspc =  `
                <ul class="produto-specifications__list">
                    <li class="produto-specifications__item">
                        Referência: ${reference}
                    </li>
                    
                    ${
                        this.data.Color ? `
                            <li class="produto-specifications__item">
                                Color: ${this.data.Color}
                            </li>
                        ` : ''
                    }

                    ${
                        this.data.Material ? `
                            <li class="produto-specifications__item">
                                Material: ${this.data.Material}
                            </li>
                        ` : ''
                    }
                    
                    ${
                        tamanho ? `
                            <li class="produto-specifications__item">
                                Tamanhos e Medidas: ${tamanho}
                            </li>
                        ` : ''
                    }
                </ul>
            `;
            if (!copyShipping) {
                $('a[href="#tab2"]').parent().hide()
                $(".produto-description-shipping .produto-description-shipping-frete").parent().hide()
            }
            if (!copyCare) {
                $('a[href="#tab3"]').parent().hide()
                $(".produto-description-shipping .produto-description-shipping-garantia").parent().hide()
            }
            
            $('.produto-description-shipping-frete').html(copyShipping);
            $('.produto-description-shipping-garantia').html(copyCare);
            
            $('.produto-description').each(function(){
                $(this).siblings(".produto-specifications").html(copyEspc);
            })
        }
    }
    guiadeMedidas() {
        if((vtxctx.categoryName ==  "Anillos") || (vtxctx.categoryName == "Collares y Colgantes") || (vtxctx.categoryName == "Pulseras")) {
            $('.produto-container--info--size-selection-links p+p').show();
        } else {
            $('.produto-container--info--size-selection-links p+p').hide();
        }
    }
    dataLayerSku () {
        for (var i = 0; i < skuJson.skus.length; i++){
            let disp = !skuJson.skus[i].available ? 'unavailable' : 'available';
            let skuID = skuJson.skus[i].sku;
            let skuName = skuJson.skus[i].skuname;
            let bestPrice = skuJson.skus[i].bestPriceFormated;
            bestPrice = bestPrice.replace('$ ', '').replace(',','.');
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
    }
    slickDefault(target) {
        $(target).css('display', "block").slick({
            slidesToShow: 4,
            slidesToScroll: 2,
            arrows: true,
            autoplay: false,
            autoplaySpeed: 3000,
            dots: false,
            infinite: false,
            prevArrow:'<svg class="slick-arrow slick-prev" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" transform="translate(0 0.655273)" fill="black"/><path d="M17.58 28.725L16.87 28.015L24.18 20.715L16.76 13.295L17.47 12.585L25.59 20.715L17.58 28.725Z" fill="white"/></svg>',
            nextArrow:'<svg class="slick-arrow slick-next" width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" transform="translate(0 0.655273)" fill="black"/><path d="M17.58 28.725L16.87 28.015L24.18 20.715L16.76 13.295L17.47 12.585L25.59 20.715L17.58 28.725Z" fill="white"/></svg>',
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 2
                    }
                },
                {
                    breakpoint: 640,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2
                    }
                }
            ]
        })
    }
    discount() {
        $('.produto-container--info .skuListPrice').each(function() {
            let oldPrice = +$(".skuListPrice").text().trim().replace("$ ","").replace(",","").replace(".","");
            let newPrice = +$(".skuBestPrice").text().trim().replace("$ ","").replace(",","").replace(".","");
            let percentage = parseFloat(((oldPrice - newPrice) / oldPrice) * 100);
            percentage = Math.round(percentage);
            $('<div class="percentage">-' + percentage + '% |</div>').insertBefore($(this));
        });
    }
    setNameBox(){
        // var productName = $(".productName").html();
        var container = $(".produto-container--info");
        var guiaDeMedidas = container.children().eq(3).children().eq(0).children().eq(1);
        var spanMedidas = guiaDeMedidas.children().eq(1)
    
        guiaDeMedidas.click(()=>{
          spanMedidas.attr("name-box", "guia-de-medidas")
    
        })
    
    
        // console.log("guia de medidas ==> ", guiaDeMedidas)
        // console.log("Nome do produto ==> ", productName)
        // console.log("AQUI função de nome...")
      }
}

$(() => {
    new Product()
})

$doc.ajaxStop(function(){
    // new Product()
    // function changeFormatPrice(element){
    //     var element = element.first().text();
    //     var priceFormat = element;
    //     priceFormat = priceFormat.replace(/,.*/g, "");
    //     return priceFormat;
    // }
    // (function ganttEach() {
    //     $(".productPrice").each(function () {
    //         $(this).find(".skuListPrice").html(
    //             changeFormatPrice($(this).find(".skuListPrice"))
    //         );
    //     });
    // })()
});

$win.load(function(){
})
$(document).ready(function () {
  PAGEWISHLIST.init();
});
const maxWhishItems = 48;
var PAGEWISHLIST = {
  init: function () {
    $(document).on('wishlistPopulated', function (e) {
      PAGEWISHLIST.doWishlistSearch();
      // WISHLIST.whenRemoveFromWishlist();
      console.log("🚀 ~ file: new-swarovski-wishlist-page.js:11 ~ e", e)
    });
  },

  options: {
    templateId: 'ff841463-47df-428c-ac2d-2cc0fe25b042',
    pageNumber: 1,
    productsPerPage: 72,
  },

  listProductSoldOut: [],

  doWishlistSearch: (boolean = false) => {
    // if(boolean){
    //   document.querySelector('.swa-product-shelf').remove();
    //   $(document).trigger('wishlistPopulated');
    // }
    
    // console.log("🚀 ~ file: new-swarovski-wishlist-page.js ~ line 29 ~ WISHLIST.listItems", WISHLIST.listItems)
    let emptyWishlist = document.querySelector('.wishlist__empty');
    let skuIds;
      if (JSON.parse(WISHLIST.listItems).length > maxWhishItems) {
        skuIds = JSON.parse(WISHLIST.listItems).slice(0, maxWhishItems) || [];
      } else {
        skuIds = JSON.parse(WISHLIST.listItems) || [];
      }
    // console.log("🚀 ~ file: new-swarovski-wishlist-page.js:30 ~ skuIds", skuIds)

    if (JSON.parse(WISHLIST.listItems).length == 0) {
      WISHLIST.emptyContent()

      return false
    }

    let skuParameter = '';
    if (skuIds.length) {
      for(var i = 0; i < skuIds.length; i++){
        skuParameter += `fq=skuId:${skuIds[i].id}&`;
      }

      $.ajax({
        type: 'GET',
        url: `/buscapagina`,
        data: `${skuParameter}PS=${PAGEWISHLIST.options.productsPerPage}&sl=${PAGEWISHLIST.options.templateId}&cc=${PAGEWISHLIST.options.productsPerPage}&sm=0&pageNumber=${PAGEWISHLIST.options.pageNumber}`,
        success: function (response) {
          $('.category__showcase .shelf').html(response);
          PAGEWISHLIST.activateHeartIcons();

          setTimeout(() => {
            var y = $(window).scrollTop(); // script para resolver a animação da shelf
            $(window).scrollTop(y+1);
            $(window).scrollTop(y+0);
          }, 800);
        },
        complete: function() {
          PAGEWISHLIST.filterProductsSoldOut();
          PAGEWISHLIST.mountShelfSoldOut();
        }
      });

    } else {
      // WISHLIST.checkIfWishlistIsEmpty();
      if(!emptyWishlist){
        // WISHLIST.emptyContent();
      }
    }
  },


  filterProductsSoldOut: () => {
    let dataSkuIdView = [];
    let skuIds;
    if (JSON.parse(WISHLIST.listItems).length > maxWhishItems) {
      skuIds = JSON.parse(WISHLIST.listItems).slice(0, maxWhishItems) || [];
    } else {
      skuIds = JSON.parse(WISHLIST.listItems) || [];
    }
    
    $(".wishlist-button").each(function() {
      var dataSkuId = $(this).data("skuid")
      dataSkuIdView.push(dataSkuId)
    })
    
    PAGEWISHLIST.listProductSoldOut = skuIds.filter(item => !dataSkuIdView.includes(+item.id))

  },

  mountShelfSoldOut: () => {
    $(".shelf ul").append(
      PAGEWISHLIST.listProductSoldOut.map(item => {
        const { id, img, description } = item
        return (`
          <li layout="${PAGEWISHLIST.options.templateId}" class="">
            <div class="swa-product-tile-wrapper js-swa-product-tile-wrapper" data-sku="${id}">
              <div class="swa-product-tile js-swa-product-tile">
                <a href="#" class="js-swa-product-tile-link">
                  <div class="prateleira-categoria--foto">
                    <img src="${img}" class="lazyPlaceholder lazed" data-lazy="${id}" style="max-width: 220px" />
                  </div>
                </a>
                    
                <a href="#">
                  <div class="swa-product-tile__information active">

                    <div class="swa-flags js-swa-flags">
                      <div class="swa-flags__labeled">
                        <span class="swa-flags__discount" value="0"></span>
                      </div>
                    </div>

                    <p>
                      <span class="swa-product-tile__information__title swa-labelflex-sans--small-strong">
                        ${description}
                      </span>
                    </p>

                    <br>

                    <div class="swa-product-tile__information__price js-swa-product-tile-price swa-label-sans--small">
                      <span class="swa-product-tile__information__price-current">
                        <span class="swa-product-price--bestPrice">Indisponível</span>
                      </span>
                    </div>
                  </div>
                </a>
              </div>
                
              <button class="wishlist-button active" data-skuid="${id}"></button>
                
            </div>
          </li>
        `)
      })
    )

    // console.log(">>>>>>>>>>>>>>>", PAGEWISHLIST.listProductSoldOut)

    if (PAGEWISHLIST.listProductSoldOut > 0 ) {
      if ($(".title-prudct-sold-out")[0]) {
        return false
      }
      $(".shelf-sold-out").prepend(`
        <h1 class="title-prudct-sold-out ls-default store-H-XL lh-1-4 text-center">Productos en tu lista, agotados</h1>
        `
      )
    } else {
      $(".title-prudct-sold-out").remove()
    }
  },

  activateHeartIcons:()=>{
    let allHeartIcons = document.querySelectorAll('.wishlist-button');

    if(allHeartIcons){
      allHeartIcons.forEach(function(array, i){
        if(!array.classList.contains('active')){
          array.classList.add('active');
        }
      });
    }
  }
};

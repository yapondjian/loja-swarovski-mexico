//lazyload preparer
var lazyObj = {
    store       : 'newswarovski',
    imgWidth    : '220',
    imgHeight   : '220',
    prepareTags : function(){
        jQuery('.lazyPlaceholder').not('.lazed').each(function(){
            var lazyProdId = jQuery(this).closest('.swa-product-tile-wrapper').attr('data-product-id');
            var ajax = new XMLHttpRequest();
            ajax.open("GET", "/api/catalog_system/pub/products/search/?fq=productId:"+lazyProdId, true);
            ajax.send();
            var that = this;
            ajax.onreadystatechange = function() {
                if (ajax.readyState == 4 && ajax.status == 200) {                
                    var data = JSON.parse(ajax.responseText);
                    
                    //img 1
                    var imgArray;
                    var imgUrl = data[0].items[0].images[0].imageUrl;
                    var imgId  = data[0].items[0].images[0].imageId;                    
                    imgArray = imgUrl.split(imgId);
                    imgId    = imgId+'-'+lazyObj.imgWidth+'-'+lazyObj.imgHeight+'';
                    imgUrl   = imgArray[0]+imgId+imgArray[1];                    
                    jQuery(that).attr('src',imgUrl);
                    jQuery(that).addClass('lazed');

                    //img 2
                    var dataImgLength = data[0].items[0].images.length;
                    if( dataImgLength >= 2 ) {
                        var imgArray2,
                            imgUrl2 = dataImgLength < 4 ? data[0].items[0].images[1].imageUrl : data[0].items[0].images[3].imageUrl,
                            imgId2  = dataImgLength < 4 ? data[0].items[0].images[1].imageId : data[0].items[0].images[3].imageId;

                            imgArray2 = imgUrl2.split(imgId2);
                            imgId2    = imgId2+'-'+lazyObj.imgWidth+'-'+lazyObj.imgHeight+'';
                            imgUrl2   = imgArray2[0]+imgId2+imgArray2[1];
                        jQuery(`<div class="hover"><img src="${imgUrl2}" class="img-hover" /></div>`).insertBefore(jQuery(that));
                    }
                }
            }
        });
    }
}

jQuery(document).ajaxComplete(function(event, xhr, settings) {   
   if(settings.url.indexOf('/buscapagina?') >= 0){
        lazyObj.prepareTags();
   }
});

jQuery(window).on('load',function(){
    lazyObj.prepareTags();
});
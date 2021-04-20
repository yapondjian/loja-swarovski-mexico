//lazyload preparer
var lazyObj = {
    store       : 'newswarovski',
    imgWidth    : '220',
    imgHeight   : '220',
    prepareTags : function(){
        jQuery('.lazyPlaceholder').not('.lazed').each(function(){
            var lazyProdId = jQuery(this).data('lazy');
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
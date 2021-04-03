var $doc = $(document);
var $win = $(window);


var newSwarovskiEmptySearch = {
    init: function(){        
        var a = fast.getQueryString();
        $(".search-term-display span,.empty-search-container p span").append(a.ft)        
    }
}

$doc.ready(function () {
    newSwarovskiEmptySearch.init();
})
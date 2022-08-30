var $doc = $(document);
var $win = $(window);

var newSwarovskiHarmonia = {
	init: function () {
		this.slideBanner();
		this.productEp2();
		this.slickShelf();
		this.carrosselMostPopular();
	},
	slideBanner: function () {
		$('.stage-new-slide').slick({
			slidesToShow: 1,
			slidesToScroll: 1,
			arrows: false,
			autoplay: true,
			autoplaySpeed: 3000,
			dots: true,
			infinite: false,
			
			responsive: [
				{
					breakpoint: 1080,
					settings: {
						arrows: false,
						dots: true
					}
				},
			]
			
		});
	},
	productEp2: function () {
    if($(window).width() < 600) {
      $('.home-collection-vertical .swa-product-shelf > ul').slick({
        slidesToShow: 1,
        slidesToScroll: 2,
        vertical:false,
        arrows: false,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: true,
        infinite: true,
        prevArrow:'<svg class="arrow-prev" style="transform: rotate(180deg); cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
        nextArrow:'<svg class="arrow-next" style="cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
    });
    } else {
      $('.home-collection-vertical .swa-product-shelf > ul').slick({
        slidesToShow: 2,
        slidesToScroll: 1,
        vertical:true,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 8000,
        dots: false,
        infinite: false,
        prevArrow:'<svg class="arrow-prev" style="transform: rotate(180deg); cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
        nextArrow:'<svg class="arrow-next" style="cursor:pointer; width: 90px;" id="Layer_1" style="enable-background:new 0 0 64 64;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g id="Icon-Chevron-Left" transform="translate(237.000000, 335.000000)"><polyline class="st0" style="fill: #dfdfdf" id="Fill-35" points="-218.7,-308.6 -216.7,-310.6 -205,-298.8 -193.3,-310.6 -191.3,-308.6 -205,-294.9      -218.7,-308.6    "/></g></g></svg>',
			});
    }

		lazyObj.prepareTags();
    
    $('.home-collection-vertical .swa-product-shelf > ul').css('opacity',1).css('height','auto');
  },
	getProductAPI: function (id) {
		var settings = {
			"url": "/api/catalog_system/pub/products/search/?fq=productId:"+id,
			"method": "GET"
		}
		
		$.ajax(settings).done(function (response) {
			console.log(response[0]);
		});
	},
	slickShelf: function () {
		$('.brand-stories--content--collection > ul').slick({
			slidesToShow: 1,
			slidesToScroll: 1,
			arrows: false,
			autoplay: true,
			autoplaySpeed: 3000,
			dots: false,
			infinite: true
		});
	},
	carrosselMostPopular: function(){
    $('.brand-prateleira .swa-product-shelf > ul').slick({
			slidesToShow: 4,
			slidesToScroll: 1,
			arrows: true,
			autoplay: true,
			autoplaySpeed: 5000,
			pauseOnFocus:false,
			pauseOnHover:false,
			dots: false,
			infinite: true,
			responsive:[
				{
					breakpoint: 1020,
					settings:{
						slidesToShow: 3
					}
				},
				{
					breakpoint: 900,
					settings:{
						slidesToShow: 2
					}
				}
			]
		});

		lazyObj.prepareTags();
  }
}

$doc.ready(function () {
	newSwarovskiHarmonia.init();
})
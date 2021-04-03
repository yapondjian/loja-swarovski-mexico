var $doc = $(document);
var $win = $(window);

var newSwarovskiInstitucional = {
  init: function () {
    this.toggleAccordion();
    this.slideNav();
  },

  toggleAccordion: function () {
    $('.accordion-title').on('click', function(){
      $(this).toggleClass('active');
      $(this).parent().find('.accordion-text').slideToggle();
    })
  },
  
  slideNav: function (){
    $('.institucional__nav ul').slick({
      dots: false,
      infinite: false,
      arrows: false,
      speed: 300,
      slidesToShow: 5,
      slidesToScroll: 2,
      variableWidth: true,
      responsive: [
        {
          breakpoint: 1080,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 640,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },        
      ]
    });

    newSwarovskiInstitucional.itemNav();
  },

  itemNav: function () {
    $('.institucional__nav ul li').each(function(){
      var listId = $(this).attr('id')

      if ( $('body').hasClass(listId) ){
        $(this).addClass('active');
        var index = $(this).data('slick-index')
        newSwarovskiInstitucional.scrollNav(index);
      }
    })
  },

  scrollNav: function (index) {
    $('.institucional__nav ul').slick('slickGoTo', index);
  },


}

$doc.ready(function () {
  newSwarovskiInstitucional.init();
})





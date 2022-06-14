var $doc = $(document);
var $win = $(window);

var newSwarovskiInstitucional = {
  init: function () {
    // this.toggleAccordion();
    this.slideNav();
    this.breadcrumb();
    if ( $('body').hasClass('fatura')){
      this.fatura()
    }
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

  fatura: function (){
    if($('body').hasClass('fatura')){
      $("#form-fatura").on("submit", function(e) {
        e.preventDefault();
        $("#form-fatura input[type='submit']").val("Enviando").removeClass('btn-error');;

        let cont = 0
        $('.input-content input').each(function(){
          if($(this).attr('value') != "Enviando"){
            if($(this).val() == ""){
              cont ++
            }  
          }
        })
        
        if(cont > 0){
          $("#form-fatura input[type='submit']").val("ingrese sus datos para continuar").addClass('btn-error');
        }else{
          var dataForm = {
            dataPedido: $('#dataPedido').val(),
            dataRazon: $('#dataRazon').val(),
            dataRFC: $('#dataRFC').val(),
            dataDireccion: $('#dataDireccion').val(),
            dataTelefono: $('#dataTelefono').val(),
            dataPago: $('#dataPago').val(),
            dataCFDI: $('#dataCFDI').val()
          }

          please.masterData.get({store: "swarovskimexico", entity: "SF", filter: "_where=dataPedido="+dataForm.dataPedido +"&_fields=_all"}, function(response){
              if(response[0] != undefined){
                  $("#form-fatura input[type='submit']").val("Factura ya solicitada").addClass('btn-error');
              }else{
                  please.masterData.post({store: "swarovskimexico", entity: "SF", data: dataForm}, function(response){
                      $("#form-fatura input[type='submit']").val("Solicitud enviada").addClass('btn-success');
                  })
              }
              console.log(response, 'response')
          })
        }
      });
    }
  },

  breadcrumb: function() {
    $(".bread-crumb ul").html(`
      <li>
          <a href="/">
              <span>Home</span>
          </a>
      </li>
      <li>
          <a href="${window.location.pathname}">
              <span>${vtxctx.searchTerm}</span>
          </a>
      </li>
    `)
    $(".institucional__breadcrumb").show()
  }
}

$doc.ready(function () {
  newSwarovskiInstitucional.init();
})





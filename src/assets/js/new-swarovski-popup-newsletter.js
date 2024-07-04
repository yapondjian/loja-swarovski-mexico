let LightboxNewsletter = {

    init: function () {
        this.newspopup();
        this.closePopup();
    },
    
    closePopup: function () {
        jQuery('#newsletter-popup .btn-close').click(function(event) {
            jQuery('#newsletter-popup').fadeOut();
                return false;
        });
    },
    newspopup: function () {
      $("#newsletter-popup .btn-close").click(function(){
        localStorage.setItem('lightbox','true');
          $("#newsletter-popup").css("display", "none");
        });
  
       if (localStorage.getItem("lightbox") == "false" || localStorage.getItem("lightbox") ==  "undefined" || localStorage.getItem("lightbox") ==  null )
          { 
           $("#newsletter-popup").attr("style", "display:block");
          }
  
  
        $('.newsletter-button-ok').on('click', function () {
          let isFormValidate = true;
      
  
          if ($('.newsletter-client-email').val() === '') {
            isFormValidate = false;
            alert("Por favor introduzca su correo electrónico");
          } if ($('.newsletter-client-name').val() === '') {
            isFormValidate = false;
            alert("por favor, escriba su nombre");
          }
    
    
    
    
    
        if (isFormValidate == true && $("#newsletterClientPolity").is(":checked") == true){
        let body = JSON.stringify({
            n : btoa($(".newsletter-client-name").val()),
            e : btoa($(".newsletter-client-email").val())
        })
      
          fetch('https://api.ifctech.com.br/supportvtex/apis-frontend/endpoints/swarovskimx/post/popup.php' , {
          method : 'POST',
          body : body,
					headers: {
						'api-key': 'NTqsf8Ia2lKohu2YlcSjItmQybyHz4WC'
					}
          })
    
          localStorage.setItem('lightbox','true');
          $('.newsletter-client-name').val('¡Nombre registrado exitosamente!');
          $('.newsletter-client-email').val('¡Correo electrónico registrado correctamente!');
        }else {
            alert("Acepta la política de privacidad.");
            return false;
        }
    
    
    
    
        })
      },  
  }
  
  LightboxNewsletter.init();
  
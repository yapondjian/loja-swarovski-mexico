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
          alert("Por favor, insira seu email");
        } if ($('.newsletter-client-name').val() === '') {
          isFormValidate = false;
          alert("Por favor, insira seu Nome");
        }
    
    
    
    
    
        if (isFormValidate == true && $("#newsletterClientPolity").is(":checked") == true){
        let body = JSON.stringify({
          n : btoa($(".newsletter-client-name").val()),
          e : btoa($(".newsletter-client-email").val())
          })
      
          fetch('https://apis-frontend-lamuutvmeq-rj.a.run.app/endpoints/swarovski/post/popup.php' , {
          method : 'POST',
          body : body
          })
    
          
          $('.newsletter-client-name').val('Nome cadastrado com sucesso !');
          $('.newsletter-client-email').val('Email cadastrado com sucesso !');
        }else {
            alert("Aceite a politica de privacidade");
            return false;
        }
    
    
    
    
        })
      },  
}

LightboxNewsletter.init();

var $doc = $(document);
var $win = $(window);

var swarovskiCheckout = {

	init: function () {},

	removeSteps: function () {
		$("body").removeClass(function (index, css) {
			return (css.match(/\bstep\S+/g) || []).join(' ');
		});
	},

	hashChange: function () {
		window.addEventListener('hashchange', function () {
			swarovskiCheckout.removeSteps();
			swarovskiCheckout.headerSteps();
		}, false);
	},

	headerSteps: function () {
		if (location.hash == "#/cart") {
			$('body').addClass('stepcart');
		} else if (location.hash == "#/email") {
			$('body').addClass('stepemail');
		} else if (location.hash == "#/profile") {
			$('body').addClass('stepprofile');
		} else if (location.hash == "#/shipping" || location.hash == "#/payment") {
			$('body').addClass('stepayment');
		} else {
			$('body').addClass('stepcheckout');
		}
	},

	linkLogout: function () {
		if ($('.client-profile-email .link-logout').length && !$('.client-profile-email .link-logout').hasClass('link-ok')) {
			$('.client-profile-email .link-logout').addClass('link-ok');
			var link = $('.client-profile-email .link-logout').attr('href');
			$('.client-profile-email .link-logout').attr('href', link + vtexjs.checkout.orderForm.orderFormId)
		}
	},
}

$doc.ready(function () {
	swarovskiCheckout.init();

	var pageHref = document.location.href;
	if (pageHref.indexOf("cart") < 0) {
		console.log('cart')
	} else {

		//agreement
		$("#cart-to-orderform").css({
			pointerEvents: "none",
			opacity: "0.5",
		});
		$(".btn-place-order-wrapper").css("cursor", "notAllowed");

		var aHtml = '<div class="agreementContainer">';
		aHtml +=
			' <div class="agreementCheck"><input type="checkbox" id="cartAgreement"></div>';
		aHtml +=
			' <div class="agreementText">He leído y acepto los <a target="_blank"  href="/terminos-y-condiciones">términos y condiciones</a>';
		aHtml += "</div>";

		if ($(".agreementContainer").length <= 0) {
			$(".btn-place-order-wrapper").after(aHtml);

			$("#cartAgreement").click(function () {
				if ($("#cartAgreement").attr("checked")) {
					$("#cart-to-orderform").css({
						pointerEvents: "all",
						opacity: "1",
					});
					$(".btn-place-order-wrapper").css("cursor", "default");
				} else {
					$("#cart-to-orderform").css({
						pointerEvents: "none",
						opacity: "0.5",
					});
					$(".btn-place-order-wrapper").css("cursor", "notAllowed");
				}
			});
		}
	}

});

$doc.ajaxStop(function () {
	swarovskiCheckout.hashChange();
	swarovskiCheckout.headerSteps();
	//$('.link-coupon-add').click();
});


$win.on('hashchange', function () {
	swarovskiCheckout.linkLogout();

	var pageHref = document.location.href;
	if (pageHref.indexOf("cart") < 0) {
		console.log('cart')
	} else {

		//agreement
		$("#cart-to-orderform").css({
			pointerEvents: "none",
			opacity: "0.5",
		});
		$(".btn-place-order-wrapper").css("cursor", "notAllowed");

		var aHtml = '<div class="agreementContainer">';
		aHtml +=
			' <div class="agreementCheck"><input type="checkbox" id="cartAgreement"></div>';
		aHtml +=
			' <div class="agreementText">He leído y acepto los <a target="_blank"  href="/terminos-y-condiciones">términos y condiciones</a>';
		aHtml += "</div>";

		if ($(".agreementContainer").length <= 0) {
			$(".btn-place-order-wrapper").after(aHtml);

			$("#cartAgreement").click(function () {
				if ($("#cartAgreement").attr("checked")) {
					$("#cart-to-orderform").css({
						pointerEvents: "all",
						opacity: "1",
					});
					$(".btn-place-order-wrapper").css("cursor", "default");
				} else {
					$("#cart-to-orderform").css({
						pointerEvents: "none",
						opacity: "0.5",
					});
					$(".btn-place-order-wrapper").css("cursor", "notAllowed");
				}
			});
		}
	}
	
})


function decimals() {
	$(".total-selling-price").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

	$(".monetary").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

	$(".new-product-price").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

	$(".old-product-price").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

	$(".sla-value").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

	$(".sight").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

	$(".description .price.pull-right").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

	$(".shipping-option-item-value").each(function (i, e) {
		$(e).html($(e).html().replace(".00", ""));
	});

};

setInterval(function () {
	decimals();
}, 600);


const funcsBirthDate = {
	init: function init() {
		var userData = vtexjs.checkout.orderForm.clientProfileData;
		//EXISTE DUAS POSSIBILIDADES DE USUÁRIOS LOGADOS
		//1° TEM DADOS SALVOS MAS NÃO ESTÁ CONECTADO
		//2° TEM DADOS SALVOS E ESTÁ CONECTADO
		//3° NÃO TEM DADOS SALVOS

		//VERIFICAÇÃO SE EXISTE DADOS DO USUÁRIO
		if (userData !== null) {
			if (
				(userData.document !== null &&
					userData.document.split('*').length > 1) ||
				(userData.firstName !== null &&
					userData.firstName.split('*').length > 1) ||
				(userData.phone !== null && userData.phone.split('*').length > 1)
			) {
				//1°
				funcsBirthDate.checKIfHaveBirthDate(1);
			} else {
				//2°
				funcsBirthDate.checKIfHaveBirthDate(2);
			}
		} else {
			//3°
			funcsBirthDate.checKIfHaveBirthDate(3);
		}

		funcsBirthDate.actions()
	},
	checKIfHaveBirthDate: function checKIfHaveBirthDate(option) {
		vtexjs.checkout.getOrderForm().done(function (orderForm) {
			var _email = '';
			switch (option) {
				case 1:
					_email = $('#client-email').val();
					break;
				case 2:
					_email = orderForm.clientProfileData.email;
					break;
				case 3:
					_email = $('#client-email').val();
					break;
			}



			window._email = _email

			funcsBirthDate.addFieldBirthDate(_email);
			
		});
	},

	verifyData: function verifyData(){
		
	
		let data = {
			'e': btoa(window._email),
			'd': btoa(window._date)
		}
		fetch('https://apis-frontend-lamuutvmeq-rj.a.run.app/endpoints/swarovskimx/post/birthday.php', {
			method: 'post',
			body: JSON.stringify(data)
		}).then(response => {
			return response.json()
		}).then(responseJson => {
			console.log(responseJson)
			if (responseJson.status == 200) {
				if(responseJson.message == "user created"){
					console.log("Criado")
	
				}else if(responseJson.message == "user updated"){
					console.log("Atualizado")
				}
			}
				

			$('body').on('click', '.close.vtexIdUI-close', function () {
				funcsBirthDate.init();
			});

		})
	},
	actions: function actions() {
		$('body').on('keyup', '.box-step #client-birthDate', function (event) {
			$('.box-step #client-birthDate').removeClass('error');
			$('.client-birthDate span.error').remove();
		});

		$('body').on('blur', '.box-step #client-birthDate', function (event) {
			if ($('.box-step #client-birthDate').val() == '') {
				//DATA DE NASCIMENTO NÃO PREENCHIDA

				$('.box-step .client-birth .help.error').remove();
				$('.box-step #client-birthDate').after(
					$('<span class="help error" style="">Campo obrigatório.</span>')
				);
				$('.box-step #client-birthDate').focus();
				$('.box-step #client-birthDate').addClass('error');
			} else {
				$('.client-birth .help.error').remove();
				$('.box-step #client-birthDate').addClass('success');

				var _dataSp = $('.box-step #client-birthDate').val()
				var dataSplit = _dataSp.replace(/-/g,'/');
				// _date = `${dataSplit[2]}/${dataSplit[1]}/${dataSplit[0]}`
				window._date = dataSplit
				funcsBirthDate.verifyData()
			}

		
			// var _element = $(this);
			// var _date = _element.val();
			// var _user_id = _element.attr('data-id');
			// var dataSplit = _date.split('-');
			// _date = `${dataSplit[2]}/${dataSplit[1]}/${dataSplit[0]}`
			// if (_user_id !== 'undefined') {
			// 	funcsBirthDate.saveData(_date, _user_id);
			// } else {
			// 	funcsBirthDate.createData(_date);
			// }

		
		});
		$('#go-to-shipping').click(function (e) {
			if ($('.box-step #client-birthDate').val() == '') {
				e.preventDefault();
				$('.client-birth .help.error').remove();
				$('.box-step #client-birthDate').after(
					'<span class="help error" style="">Campo obrigatório.</span>'
				);
				$('.box-step #client-birthDate').focus();
				$('.box-step #client-birthDate').addClass('error');
			}
		});
	},
	
	addFieldBirthDate: function addFieldBirthDate(_email) {
		console.log({ _email });



		if ($('.client-birth').length == 0 && window.location.hash == '#/profile') {
			const emailInput = $('.client-email');
			emailInput.addClass('pull-left');

			// placeholder="dd-mm-yyyy"
			$('.client-email').after(`
		  <p class="client-birth input pull-left text required mask">
			<label for="client-birthDate">Fecha de Nacimiento</label>
			<input
			  type="date"
			  id="client-birthDate"
			  class="input-small"
			  email="${_email}"
			/>
		  </p>
		`);
		}
	},
};

$(window).on('hashchange', function () {
	if (window.location.hash === '#/profile') {
		var inputFirstName = $('#client-first-name');
		var inputLastName = $('#client-last-name');
		var inputDocument = $('#client-document');
		var inputPhone = $('#client-phone');

		if (vtexjs.checkout.orderForm.clientProfileData !== null) {
			var profileData = vtexjs.checkout.orderForm.clientProfileData;
			inputFirstName.val(profileData.firstName);
			inputLastName.val(profileData.lastName);
			inputDocument.val(profileData.document);
			inputPhone.val(profileData.phone);
		}
	}

	setTimeout(function () {
		window.location.hash !== '#/cart' &&
			window.location.hash !== '#/email' &&
			window.location.hash !== ''
			? funcsBirthDate.init()
			: null;
	}, 1200);
});

$(document).ready(function () {
	setTimeout(function () {
		window.location.hash !== '#/cart' &&
			window.location.hash !== '#/email' &&
			window.location.hash !== ''
			? funcsBirthDate.init()
			: null;
	}, 1200);
});

let giftwrapping = {
    renderElement:function(){
        let element = `
        <section class="giftwrapping">
            <div class="giftwrapping__content">
                <div class="giftwrapping__top">
                    <div class="giftwrapping__inputbox">
                        <input type="checkbox" name="acceptgift" id="acceptgift" class="acceptgift">
                        <label for="acceptgift" class="acceptgift">
                            Agregar bolsa de regalo*
                        </label>
                    </div>
                    <div class="giftwrapping__text">
                        <p class="giftwrapping__paragraph">
                            Haz que el regalo sea aún más especial incluyendo una bolsa premium con el logo de la marca y un envoltorio colorido.
                        </p>
                        <p class="giftwrapping__paragraph">
                            <strong>Nota:</strong>
                            Al elegir la opción de regalo, todos sus artículos se envolverán dentro de una misma bolsa de regalo.
                        </p>
                        <p class="giftwrapping__paragraph">
                            <strong>Sostenibilidad:</strong>
                            • Nuestros nuevos materiales de envoltura se han elegido pensando en nuestro hermoso planeta.
                        </p>
                    </div>
                </div>	
                <div class="giftwrapping__products productlist__gifts">
                    
                        <div class="productlist__gifts" data-sku="3506" data-seller="1">
                            <div class="productlist__image">
                                <img src="https://newswarovskimexico.vteximg.com.br/arquivos/ids/180972_2/5618129.jpg"/>
                            </div>
                            <div class="productlist__text">
                                <h3 class="productlist__title">Bolsa de regalo</h3>
                                <p class="productlist__content"> </p>
                            </div>
                            <div class="productlist__input">
                                <input type="checkbox" class="acceptgift" name="acceptgift_product1" id="acceptgift_product1">
                                <label for="acceptgift_product1" class="acceptgift"></label>
                            </div>
                        </div>
                    
                    <!-- 
                    <div class="productlist__gifts" data-sku="3506" data-seller="1">
                        <div class="productlist__image">
                            <img src="https://newswarovskimexico.vteximg.com.br/arquivos/ids/180972_2/5618129.jpg"/>
                        </div>
                        <div class="productlist__text">
                            <h3 class="productlist__title">Sacola de presente</h3>
                            <p class="productlist__content">Sacola de presente</p>
                        </div>
                        <div class="productlist__input">
                        <input type="checkbox" class="acceptgift" name="acceptgift_product2" id="acceptgift_product2">
                        <label for="acceptgift_product2" class="acceptgift"></label>
                        </div>
                    </div>
                    -->
                </div>
            </div>
        </section>
        `;

        if($('.giftwrapping').length == 0){
            $(element).appendTo('#cartLoadedDiv .cart');
        }
    },

    showOptions:function(){
        $('.giftwrapping__inputbox input').click(function(){

            if($(this).is(':checked')){
                $('.giftwrapping__products').addClass('giftwrapping__products--active')
            }else{
                $('.giftwrapping__products').removeClass('giftwrapping__products--active')
                // giftwrapping.removeToCart()
                if($('#acceptgift_product1').is(':checked')){
                    $('#acceptgift_product1').attr('checked', false)
                    giftwrapping.removeToCart()
                }
            }
            
            
        })
    },
    sendToCart:function(){

        $('.productlist__input input').click(function(){

            if($(this).is(':checked')){

                const item = {
                    id: $(this).parents('.productlist__gifts').data().sku,
                    quantity: 1,
                    seller: $(this).parents('.productlist__gifts').data().seller
                };
                vtexjs.checkout.addToCart([item], null, vtexjs.checkout.orderForm.salesChannel)

            }else{
                giftwrapping.removeToCart()
            }

            

        })
        
    },
    removeToCart:function(){
        vtexjs.checkout.getOrderForm()
        .then(function(orderForm) {
        
            orderForm.items.filter((el, i)=>{
                if(el.name.indexOf('regalo') > 0){

                    const itemsToRemove = [
                        {
                            "index": i,
                            "quantity": 0,
                        }
                    ]
                    return vtexjs.checkout.removeItems(itemsToRemove); 
                    
                }
            })    
        })
    },
    checkProductQuantity: function(){
        setInterval(()=>{
            $('.product-item').each(function(){
                if($(this).data().sku == "3506"){
                    $(this).find('.quantity').css('opacity', 0).css('pointer-events', 'none')
                    $(this).find('.list-price').hide()
                } 
            })
        },400)
    },  
    init:function(){
        this.renderElement()
        this.showOptions()
        this.sendToCart()
        this.checkProductQuantity()
    }
}

$(window).on('orderFormUpdated.vtex', function(evt, orderForm) {
    giftwrapping.init()

    if($('#acceptgift').is(':checked') == false){
        orderForm.items.filter((el, i)=>{
            if(el.name.indexOf('regalo') > 0){
    
                const itemsToRemove = [
                    {
                        "index": i,
                        "quantity": 0,
                    }
                ]
                return vtexjs.checkout.removeItems(itemsToRemove); 
                
            }
        }) 
    }

    if(orderForm.items.length == 1){
        orderForm.items.filter((el, i)=>{
            if(el.name.indexOf('regalo') > 0){
    
                const itemsToRemove = [
                    {
                        "index": i,
                        "quantity": 0,
                    }
                ]
                return vtexjs.checkout.removeItems(itemsToRemove); 
                
            }
        }) 
    }

    
});

// if(window.location.href.indexOf('myvtex') > 0){
//     $(window).on('orderFormUpdated.vtex', function(evt, orderForm) {
//         giftwrapping.init()

//         // if($('.giftwrapping__products--active').length == 0){
//         //     giftwrapping.removeToCart()
//         // }
//     });
    
// }


/***************************************************** */
/****************** CHECKOUT ANTIGO ****************** */
/***************************************************** */

/*
var removeDone = function () {
	var allDone = document.querySelectorAll('.checkout-progression__step--done');
	if (allDone.length > 0) {
		for (var i = 0; i < allDone.length; i++) {
			document.querySelectorAll('.checkout-progression__step')[i]
				.classList.remove('checkout-progression__step--done');
		}
	}
};

var getCurrentStep = function () {
	var pageHref = document.location.href;

	if (pageHref.indexOf('cart') < 0) {
		document.querySelector('.checkout-progression').style.display = 'block';
	} else {
		document.querySelector('.checkout-progression').style.display = 'none';

		//agreement
		$('#cart-to-orderform').css({
			pointerEvents: 'none',
			opacity: '0.5'
		})
		$('.btn-place-order-wrapper').css('cursor', 'notAllowed');

		var aHtml = '<div class="agreementContainer">';
		aHtml += ' <div class="agreementCheck"><input type="checkbox" id="cartAgreement"></div>';
		aHtml += ' <div class="agreementText">He leído y acepto los <a target="_blank"  href="/institucional/terminos-y-condiciones">términos y condiciones</a> y la <a target="_blank" href="/institucional/privacidad">política de privacidad</a></div>';
		aHtml += '</div>';
		//  aHtml += '<div class="text-desc" style="text-align: right;"><br>Obtén un 5% de descuento adicional pagando con Tarjeta de crédito, <br>débito o Paypal</div>';

		if ($('.agreementContainer').length <= 0) {
			$('.btn-place-order-wrapper').after(aHtml);
			$('#cartAgreement').click(function () {
				if ($('#cartAgreement').attr('checked')) {
					$('#cart-to-orderform').css({
						pointerEvents: 'all',
						opacity: '1'
					})
					$('.btn-place-order-wrapper').css('cursor', 'default');
				} else {
					$('#cart-to-orderform').css({
						pointerEvents: 'none',
						opacity: '0.5'
					})
					$('.btn-place-order-wrapper').css('cursor', 'notAllowed');
				}
			});
		}
	}

	if (pageHref.indexOf('profile') >= 0) {

		if (document.querySelectorAll('.checkout-progression__step--current').length > 0) {
			document.querySelector('.checkout-progression__step--current').classList.remove('checkout-progression__step--current');
		}

		document.querySelector('#checkout-step1')
			.classList.add('checkout-progression__step--current');

		removeDone();

	} else if (pageHref.indexOf('shipping') >= 0) {

		if (document.querySelectorAll('.checkout-progression__step--current').length > 0) {
			document.querySelector('.checkout-progression__step--current').classList.remove('checkout-progression__step--current');
		}

		removeDone();

		document.querySelector('#checkout-step2')
			.classList.add('checkout-progression__step--current');

		document.querySelector('#checkout-step1')
			.classList.add('checkout-progression__step--done');


	} else if (pageHref.indexOf('payment') >= 0) {

		if (document.querySelectorAll('.checkout-progression__step--current').length > 0) {
			document.querySelector('.checkout-progression__step--current').classList.remove('checkout-progression__step--current');
		}

		document.querySelector('#checkout-step3')
			.classList.add('checkout-progression__step--current');

		document.querySelector('#checkout-step1')
			.classList.add('checkout-progression__step--done');

		document.querySelector('#checkout-step2')
			.classList.add('checkout-progression__step--done');
	}
};

document.addEventListener('DOMContentLoaded', (e) => {
	getCurrentStep();
})

window.addEventListener('hashchange', (e) => {
	getCurrentStep();
})


$('body').append('<form><input type="hidden" id="deviceId" name="deviceId" /></form>');
$.getScript("https://secure.mlstatic.com/org-img/checkout/custom/0.6/threat_metrix.js", function () {});

function startTimer() {
	setTimeout(stopTimer, 2000);
}

function stopTimer() {
	window.vtex.deviceFingerprint = document.getElementById('deviceId').value;
	console.log("MP-deviceId : " + document.getElementById('deviceId').value)
}
window.onload = startTimer;

$(document).ajaxComplete(function () {

})

window.addEventListener('hashchange', (e) => {

	var pageHref = document.location.href;

	if (pageHref.indexOf('shipping') >= 0 || pageHref.indexOf('profile') >= 0) {
		$('.btn-go-to-payment').text('REALIZAR PAGO')
	}
})

$('body').on('click', '.postal-code-value', function () {
	if ($('.postal-code-value').text().indexOf('*') >= 0) {
		vtexid.start()
	}
})

//checkout v6

$('body').on('click', '.srp-address-title', function () {
	if ($('.srp-address-title').text().indexOf('*') >= 0) {
		vtexid.start()
	}
})


$(document).ajaxStop(function () {
	//$('.link-coupon-add').click();
});


const _headers = {
	Accept: 'application/vnd.vtex.ds.v10+json',
	'Content-Type': 'application/json',
};

console.log('checkout working');

const funcsBirthDate = {
	init: function init() {
		var userData = vtexjs.checkout.orderForm.clientProfileData;
		//EXISTE DUAS POSSIBILIDADES DE USUÁRIOS LOGADOS
		//1° TEM DADOS SALVOS MAS NÃO ESTÁ CONECTADO
		//2° TEM DADOS SALVOS E ESTÁ CONECTADO
		//3° NÃO TEM DADOS SALVOS

		//VERIFICAÇÃO SE EXISTE DADOS DO USUÁRIO
		if (userData !== null) {
			if (
				(userData.document !== null &&
					userData.document.split('*').length > 1) ||
				(userData.firstName !== null &&
					userData.firstName.split('*').length > 1) ||
				(userData.phone !== null && userData.phone.split('*').length > 1)
			) {
				//1°
				funcsBirthDate.checKIfHaveBirthDate(1);
			} else {
				//2°
				funcsBirthDate.checKIfHaveBirthDate(2);
			}
		} else {
			//3°
			funcsBirthDate.checKIfHaveBirthDate(3);
		}
	},
	checKIfHaveBirthDate: function checKIfHaveBirthDate(option) {
		vtexjs.checkout.getOrderForm().done(function (orderForm) {
			var _email = '';
			switch (option) {
				case 1:
					_email = $('#client-email').val();
					break;
				case 2:
					_email = orderForm.clientProfileData.email;
					break;
				case 3:
					_email = $('#client-email').val();
					break;
			}

			$.ajax({
				headers: _headers,
				url: '/api/dataentities/CL/search?email=' +
					_email +
					'&_fields=id,birthdayDate',
				success: function success(user) {
					console.log('success getting API', user);

					if (user.length > 0) {
						//EMAIL CADASTRADO
						var _user_id = user[0].id;

						var _date =
							user[0].birthdayDate !== null &&
							user[0].birthdayDate !== undefined ?
							user[0].birthdayDate.split('T')[0] :
							$('.box-step #client-birthDate').val();

						funcsBirthDate.addFieldBirthDate(_date, _user_id);
						console.log('Email está cadastrado');

						if (_date === '') {
							//NÃO POSSUI DATA DE NASCIMENTO
							//FORÇA USUÁRIO PREENCHER DATA DE NASCIMENTO
							if (option === 1) {
								window.location.hash !== '#/profile' ?
									$('.link-box-edit.btn.btn-small').click() :
									null;

								var interval = setInterval(function () {
									var userData = vtexjs.checkout.orderForm.clientProfileData;
									if (
										(userData.document !== null &&
											userData.document.split('*').length == 1) ||
										userData.firstName.split('*').length == 1 ||
										userData.phone.split('*').length == 1
									) {
										if (window.location.hash !== '#/profile') {
											window.location.hash = '#/profile';
											clearInterval(interval);
										}
									}
								}, 1000);
							} else if (option === 2) {
								window.location.hash !== '#/profile' ?
									(window.location.hash = '#/profile') :
									null;
							}
						}
						funcsBirthDate.actionToSaveOrCreate();
					} else {
						//EMAIL NÃO CADASTRADO
						funcsBirthDate.addFieldBirthDate('');
						window.location.hash !== '#/profile' ?
							(window.location.hash = '#/profile') :
							null;

						funcsBirthDate.actionToSaveOrCreate();
					}
					$('body').on('click', '.close.vtexIdUI-close', function () {
						funcsBirthDate.init();
					});
				},
			});
		});
	},
	actionToSaveOrCreate: function actionToSaveOrCreate() {
		$('body').on('keyup', '.box-step #client-birthDate', function (event) {
			$('.box-step #client-birthDate').removeClass('error');
			$('.client-birthDate span.error').remove();
		});

		$('body').on('blur', '.box-step #client-birthDate', function (event) {
			if ($('.box-step #client-birthDate').val() == '') {
				//DATA DE NASCIMENTO NÃO PREENCHIDA

				$('.box-step .client-birth .help.error').remove();
				$('.box-step #client-birthDate').after(
					$('<span class="help error" style="">Campo obrigatório.</span>')
				);
				$('.box-step #client-birthDate').focus();
				$('.box-step #client-birthDate').addClass('error');
			} else {
				$('.client-birth .help.error').remove();
				$('.box-step #client-birthDate').addClass('success');
			}

			var _element = $(this);
			var _date = _element.val();
			var _user_id = _element.attr('data-id');
			if (_user_id !== 'undefined') {
				funcsBirthDate.saveData(_date, _user_id);
			} else {
				funcsBirthDate.createData(_date);
			}
		});
		$('#go-to-shipping').click(function (e) {
			if ($('.box-step #client-birthDate').val() == '') {
				e.preventDefault();
				$('.client-birth .help.error').remove();
				$('.box-step #client-birthDate').after(
					'<span class="help error" style="">Campo obrigatório.</span>'
				);
				$('.box-step #client-birthDate').focus();
				$('.box-step #client-birthDate').addClass('error');
			}
		});
	},
	createData: function createData(_date) {
		if (_date != '' && _date != undefined && _date != null) {
			var _email = $('#client-email').val();
			var _json = {
				email: _email,
				birthdayDate: _date,
			};

			$.ajax({
				type: 'PATCH',
				method: 'PATCH',
				headers: _headers,
				data: JSON.stringify(_json),
				url: '/api/dataentities/CL/documents/',
				success: function success(user) {
					//CRIOU USUÁRIO JUNTO COM DATA DE NASCIMENTO
					console.log('user has been created', user);
				},
				error: function (err) {
					console.log("it wasn't possible to create a new user", err);
				},
			});
		}
	},
	saveData: function saveData(_date, _user_id) {
		if (_date != '' && _date != undefined && _date != null) {
			var _json = {
				birthdayDate: _date,
			};

			$.ajax({
				type: 'PATCH',
				method: 'PATCH',
				headers: _headers,
				data: JSON.stringify(_json),
				url: '/api/dataentities/CL/documents/' + _user_id,
				success: function success(user) {
					//DATA DE NASCIMENTO CADASTRADA COM SUCESSO
				},
			});
		}
	},
	addFieldBirthDate: function addFieldBirthDate(_date, _user_id) {
		console.log({
			_date
		});

		if ($('.client-birth').length == 0 && window.location.hash == '#/profile') {
			const emailInput = $('.client-email');
			emailInput.addClass('pull-left');

			// placeholder="dd-mm-yyyy"
			$('.client-email').after(`
			<p class="client-birth input pull-left text required mask">
				<label for="client-birthDate">Fecha de nacimiento</label>
				<input
					type="date"
					id="client-birthDate"
					class="input-small"
					value="${_date}"
					data-id="${_user_id}"
				/>
			</p>
		`);
		}
	},
};

$(window).on('hashchange', function () {
	if (window.location.hash === '#/profile') {
		var inputFirstName = $('#client-first-name');
		var inputLastName = $('#client-last-name');
		var inputDocument = $('#client-document');
		var inputPhone = $('#client-phone');

		if (vtexjs.checkout.orderForm.clientProfileData !== null) {
			var profileData = vtexjs.checkout.orderForm.clientProfileData;
			inputFirstName.val(profileData.firstName);
			inputLastName.val(profileData.lastName);
			inputDocument.val(profileData.document);
			inputPhone.val(profileData.phone);
		}
	}

	setTimeout(function () {
		window.location.hash !== '#/cart' &&
			window.location.hash !== '#/email' &&
			window.location.hash !== '' ?
			funcsBirthDate.init() :
			null;
	}, 1200);
});

$(document).ready(function () {
	setTimeout(function () {
		window.location.hash !== '#/cart' &&
			window.location.hash !== '#/email' &&
			window.location.hash !== '' ?
			funcsBirthDate.init() :
			null;
	}, 1200);
});


*/
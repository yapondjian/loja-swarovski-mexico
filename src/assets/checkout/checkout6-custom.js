var PaypalACDC=document.createElement("script");
PaypalACDC.type="text/javascript";
PaypalACDC.src="/files/checkout5-paypal-ACDC.js";
document.body.appendChild(PaypalACDC);

var PaypalCheckout=document.createElement("script");
PaypalCheckout.type="text/javascript";
PaypalCheckout.src="/files/checkout5-paypal-checkout.js";
document.body.appendChild(PaypalCheckout);

var PaypalFraudnet=document.createElement("script");
PaypalFraudnet.type="text/javascript";
PaypalFraudnet.src="/files/checkout5-paypal-fraudnet.js";
document.body.appendChild(PaypalFraudnet);

// var PaypalCheckoutRT=document.createElement("script");
// PaypalCheckoutRT.type="text/javascript";
// PaypalCheckoutRT.src="/files/checkout5-paypalrt.js";
// document.body.appendChild(PaypalCheckoutRT);

// var PaypalOXXO=document.createElement("script");
// PaypalOXXO.type="text/javascript";
// PaypalOXXO.src="/files/checkout5-oxxo.js";
// document.body.appendChild(PaypalOXXO);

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

function alertCheckbox(){
	$('body').on('click', '.btn-place-order-wrapper', function () {
		let checkbox = $("#cartAgreement");
		
		if(checkbox.is(":checked")) {
			// console.log("O cliente marcou o checkbox");
		} else {
			// console.log("O cliente não marcou o checkbox");
			alert("Para finalizar la compra, usted deberá hacer clic en el botón y aceptar los términos y condiciones")
		}
	});
};

$doc.ready(function () {
	alertCheckbox();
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
			$(".btn-place-order-wrapper").before(aHtml);
			
			$("#cartAgreement").click(function () {
				if ($("#cartAgreement").attr("checked")) {
					$(".agreementContainer").css({
						backgroundColor: "#8bcb8b"
					})
					$("#cart-to-orderform").css({
						pointerEvents: "all",
						opacity: "1",
					});
					$(".btn-place-order-wrapper").css("cursor", "default");
				} else {
					$(".agreementContainer").css({
						backgroundColor: "#ff7c7c"
					})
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
			$(".btn-place-order-wrapper").before(aHtml);
			
			$("#cartAgreement").click(function () {
				if ($("#cartAgreement").attr("checked")) {
					$(".agreementContainer").css({
						backgroundColor: "#8bcb8b"
					})
					$("#cart-to-orderform").css({
						pointerEvents: "all",
						opacity: "1",
					});
					$(".btn-place-order-wrapper").css("cursor", "default");
				} else {
					$(".agreementContainer").css({
						backgroundColor: "#ff7c7c"
					})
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
				fetch('https://api.ifctech.com.br/supportvtex/apis-frontend/endpoints/swarovskimx/post/birthday.php', {
					method: 'post',
					body: JSON.stringify(data),
					headers: {
						'api-key': 'NTqsf8Ia2lKohu2YlcSjItmQybyHz4WC'
					}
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



/* DATALAYER */

var CheckoutSteps = {
	init: function(){
		CheckoutSteps.sendData();
	},
	mountProducts: function(){
		products = []
		var i = 0
		vtexjs.checkout.getOrderForm()
		.done(function(orderForm) {
			orderForm.items.forEach(function (item) {
				console.log(item, i)
				productName = item["name"].replace(item["skuName"], "").trim();
				products.push({
					'name': item["name"],
					'id': item["productId"],
					'productRefId': item["productRefId"],
					'brand': "Swarovski",
					'category': item["productCategories"],
					'price': item["price"],
					'variant': item["skuName"],
					'quantity': item["quantity"]
				});
				i = i + 1;
			});
		});
		
		return products;
	},
	sendData: function(){
		products = CheckoutSteps.mountProducts();
		dataLayer.push({
			'event': 'checkout',
			'ecommerce': {
				'checkout': {
					'products': products
				}
			},
			'event': 'CheckoutStep'
		});
	}
}

try {
	$(document).ready(function(){
		setTimeout(() => {
			CheckoutSteps.init();
		}, 750);
	})
	
}catch(err) {
	console.log(err)
}

setInterval(() => {
    const street = document.getElementById('ship-street');
    const receiverName = document.getElementById('ship-receiverName');
    if (street) {
        const maxChars = 50;
        if (street.getAttribute('maxlength') !== String(maxChars)) {
            street.setAttribute('maxlength', maxChars);
        }
        if (street.value.length > maxChars) {
            street.value = street.value.slice(0, maxChars);
        }
    }
    if (receiverName) {
        const maxChars = 30;
        if (receiverName.getAttribute('maxlength') !== String(maxChars)) {
            receiverName.setAttribute('maxlength', maxChars);
        }
        if (receiverName.value.length > maxChars) {
            receiverName.value = receiverName.value.slice(0, maxChars);
        }
    }
}, 500);

document.addEventListener('DOMContentLoaded', async function() {
const scriptId = "vtex-b2bill";
if (!document.getElementById(scriptId)) {
	const script = document.createElement("script");
	script.src = "//cdn.jsdelivr.net/gh/ifclatam-dcp/vtex-b2bill@main/b2b-mx.min.js";
	script.id = scriptId;
	document.body.appendChild(script);
	$.getScript("https://cdn.jsdelivr.net/gh/ifclatam-dcp/vtex-b2bill@main/b2b-mx.min.js")
}
})
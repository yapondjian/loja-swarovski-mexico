// NÃO REMOVER ESSE SCRIPT
// LÓGICA PARA A FORMA DE PAGAMENTO "PAGAMENTO INSTANT NEO" (SPINPAY)
setInterval(function(){if(0===$("#banner-spin").length){const n='<img id="banner-spin" src="https://spinp.vteximg.com.br/arquivos/spinpay_vtex_default6.png"/>';0!==$(".box-payment-spinpay").length&&$(".box-payment-spinpay").html(n),0!==$(".SpinPayPaymentGroup").length&&$(".SpinPayPaymentGroup").html(n),$("#payment-group-SpinPayPaymentGroup").children().css({"background-image":"url('https://spinp.vteximg.com.br/arquivos/spinpay_vtex_icon2.png'","background-size":"40px 25px"}),$("#payment-group-SpinPayPaymentGroup").children().html("Pagamento Instantâneo")}},100);
// FIM LÓGICA "PAGAMENTO INSTANT NEO"



var $doc = $(document);
var $win = $(window);

var swarovskiCheckout = {

  init: function () {
    this.config();
		this.start();
		this.events();   
  },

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

  config: function () {
		this.itens = [];
		this.MaxItem = 0;
	},

	start: function () {
		this.generateList();
		this.sortItens(this.itens);
		this.replaceList();
		this.mathMaxItem(this.itens);
	},

	addAttrTag: function (elm, attr, val) {
		elm.attr(attr, val);
	},

	generateAtrrs: function () {
		var _this = this,
			val = 0;

		$('.shipping-sla-selector')
			.eq(0)
			.find('.shipping-sla-options li a span')
			.each(function () {
				/*var val = parseFloat($(this).text().split('R$')[1].split('-')[0].replace(',','.'));*/
				var val = $(this).text().split('AtÃ©');
				var val01 = val[val.length - 1].trim().split(' ')[0];

				// _this.addAttrTag($(this).parent().parent(),'data-valueOrder', val01);
				// _this.addAttrTag($(this),'data-valueOrder', val01);
			});
	},

	organizeListShipping: function () {
		var _this = this;
	},

	generateList: function () {
		var _this = this;

		$('.shipping-sla-selector')
			.eq(0)
			.find('.shipping-sla-options li a span')
			.each(function () {
				/*var val = parseFloat($(this).text().split('R$')[1].split('-')[0].replace(',','.'));*/
				var val = $(this).text().split('AtÃ©');
				var val01 = val[val.length - 1].trim().split(' ')[0];

				_this.addAttrTag($(this).parent().parent(), 'data-valueOrder', val01);
				_this.addAttrTag($(this), 'data-valueOrder', val01);
				_this.itens.push(val01);
			});
	},

	mathMaxItem: function (array) {
		var _this = this;

		this.MaxItem = Math.max.apply(null, array);
	},

	sortItens: function (array) {
		var _this = this;
		array.sort(function (a, b) {
			return a - b;
		});
	},

	getMaxValue: function () {
		var _this = this;
	},

	replaceList: function (list) {
		var _this = this;

		for (var i = 0; i < _this.itens.length; i++) {
			$('.shipping-sla-selector')
				.eq(0)
				.find('.shipping-sla-options')
				.append(
					$('.shipping-sla-selector')
						.eq(0)
						.find(
							'.shipping-sla-options li[data-valueorder="' +
							_this.itens[i] +
							'"]'
						)
				);
		}
	},

	events: function () {
		var _this = this;

		_this.generateAtrrs();

		//$('.shipping-sla-selector').eq(0).find('.shipping-sla-options li').eq(0).find('a').trigger('click');

		var firstItem = $('.shipping-sla-selector')
			.eq(0)
			.find('.shipping-sla-options li')
			.attr('data-valueorder');

		if (parseFloat(_this.MaxItem) != parseFloat(firstItem)) {
			//$('.shipping-sla-selector').eq(0).find('.shipping-sla-options li').eq(0).find('a').trigger('click');
		}
		var count = 0;
		$(window).on('orderFormUpdated.vtex', function () {
			if (count === 1) {
				//$('.shipping-sla-selector').eq(0).find('.shipping-sla-options li').eq(0).find('a').trigger('click');

				count++;
			}
			_this.generateList();
			_this.sortItens(_this.itens);
			_this.replaceList();
			_this.mathMaxItem(_this.itens);
		});

		$('#cart-shipping-calculate').live('click', function () {
			var count = 0;
			_this.generateList();
			_this.sortItens(_this.itens);
			_this.replaceList();
			_this.mathMaxItem(_this.itens);

			setTimeout(function () {
				//$('.shipping-sla-selector').eq(0).find('.shipping-sla-options li').eq(0).find('a').trigger('click');
			}, 500);
		});
	},
}

if (document.getElementById('ship-postal-code') != null){
	let cep = setInterval(function () {
		document
			.getElementById('ship-postal-code')
			.addEventListener('input', function () {
				if (this.value.length == 8) {
					vtexjs.checkout
						.getAddressInformation({
							postalCode: this.value,
							country: 'BRA',
						})
						.done(function (result) {
							if (result.street == '') {
								setTimeout(function () {
									if (!document.getElementById('erroCep')) {
										document
											.querySelector(
												'p.ship-postal-code.required.input.text.mask'
											)
											.insertAdjacentHTML(
												'beforeend',
												'<span id="erroCep" style="color:red; display:none">CEP não localizado. Digite novamente ou preencha os campos abaixo.</span>'
											);
										document.getElementById('erroCep').style.display = 'block';
									}
								}, 5000);
							} else {
								setTimeout(function () {
									if (!document.getElementById('erroCep')) {
										document
											.querySelector(
												'p.ship-postal-code.required.input.text.mask'
											)
											.insertAdjacentHTML(
												'beforeend',
												'<span id="erroCep" style="color:red; display:none">CEP nÃ£o localizado. Digite novamente ou preencha os campos abaixo.</span>'
											);
										document.getElementById('erroCep').style.display = 'none';
									}
								}, 5000);
							}
						});
				} else {
					document.getElementById('erroCep').style.display = 'none';
				}
			});
	}, 3000);
}

$('body').on('click', '.postal-code-value', function () {
	if ($('.postal-code-value').text().indexOf('*') >= 0) {
		vtexid.start();
	}
});
//checkout v6

$('body').on('click', '.srp-address-title', function () {
	if ($('.srp-address-title').text().indexOf('*') >= 0) {
		vtexid.start();
	}
});

const _headers = {
	Accept: 'application/vnd.vtex.ds.v10+json',
	'Content-Type': 'application/json',
};

console.log('checkout working');

$doc.ready(function () {
  swarovskiCheckout.init();

  hash = window.location.hash;

	if (hash == '#/shipping') {
		orderShipping.init();
	}

	if (hash == '#/cart') {
		swarovskiCheckout.init();
	}
});

$doc.ajaxStop(function () {
  swarovskiCheckout.hashChange();
  swarovskiCheckout.headerSteps();
  //$('.link-coupon-add').click();
});

$win.on('hashchange', function () {
	hash = window.location.hash;

	if (hash == '#/shipping') {
		setTimeout(function () {
			orderShipping.init();
		}, 100);
	}

	if (hash == '#/cart') {
		swarovskiCheckout.init();
	}
});

$win.on('orderFormUpdated.vtex', function (evt, orderForm) {
});


/*******************************************/
/********** DATA DE NASCIMENTO *************/
/*******************************************/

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
				url:
					'/api/dataentities/CL/search?email=' +
					_email +
					'&_fields=id,birthdayDate',
				success: function success(user) {
					console.log('success getting API', user);

					if (user.length > 0) {
						//EMAIL CADASTRADO
						var _user_id = user[0].id;

						var _date =
							user[0].birthdayDate !== null &&
								user[0].birthdayDate !== undefined
								? user[0].birthdayDate.split('T')[0]
								: $('.box-step #client-birthDate').val();

						funcsBirthDate.addFieldBirthDate(_date, _user_id);
						console.log('Email está cadastrado');

						if (_date === '') {
							//NÃO POSSUI DATA DE NASCIMENTO
							//FORÇA USUÁRIO PREENCHER DATA DE NASCIMENTO
							if (option === 1) {
								window.location.hash !== '#/profile'
									? $('.link-box-edit.btn.btn-small').click()
									: null;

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
								window.location.hash !== '#/profile'
									? (window.location.hash = '#/profile')
									: null;
							}
						}
						funcsBirthDate.actionToSaveOrCreate();
					} else {
						//EMAIL NÃO CADASTRADO
						funcsBirthDate.addFieldBirthDate('');
						window.location.hash !== '#/profile'
							? (window.location.hash = '#/profile')
							: null;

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
		console.log({ _date });

		if ($('.client-birth').length == 0 && window.location.hash == '#/profile') {
			const emailInput = $('.client-email');
			emailInput.addClass('pull-left');

			// placeholder="dd-mm-yyyy"
			$('.client-email').after(`
		  <p class="client-birth input pull-left text required mask">
			<label for="client-birthDate">Data de nascimento</label>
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

$win.on('hashchange', function () {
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

$doc.ready(function () {
	setTimeout(function () {
		window.location.hash !== '#/cart' &&
			window.location.hash !== '#/email' &&
			window.location.hash !== ''
			? funcsBirthDate.init()
			: null;
	}, 1200);
});



/*******************************************/
/*************** RENDER MODAL **************/
/*******************************************/

$(() => checkIfVtexLoaded());

function checkIfVtexLoaded() {
	setTimeout(() => {
		if (vtexjs) {
			return getPromotionData();
		} else checkIfVtexLoaded();
	}, 100);
}

const getPromotionData = () =>
	$.ajax({
		url:
			'/api/dataentities/PR/search?promotion_id=1&_fields=active,productName,limitValue,firstPhrase',
		headers: {
			Accept: 'application/vnd.vtex.ds.v10+json',
			'Content-Type': 'application/json',
		},
		success: function (res) {
			if(res.length){
				const promotion = res[0];

				if (promotion.active) return renderPopup(promotion);
			}
		},
		error: function (e) {
			console.log('error getting popup info', e);
		},
	});

function renderPopup(promotion) {
	let { productName, limitValue, firstPhrase } = promotion;

	if (!firstPhrase) firstPhrase = 'PARA GANHAR UM';

	const remainingValue = vtexjs.checkout.orderForm.items.reduce(
		(acc, { price }) => {
			const fixPrice = (price) => {
				const priceString = price.toString();
				const priceArray = priceString.split('');

				// assuming it's ALWAYS 2 numbers after comma
				const twoLastDigits = priceArray.splice(priceString.length - 2);
				priceArray.push('.');

				const fixedPriceArray = priceArray.concat(twoLastDigits);

				return Number(fixedPriceArray.join(''));
			};

			return acc + fixPrice(price);
		},
		0
	);

	const value = (limitValue - remainingValue).toFixed(2).replace('.', ',');

	const currentCartValue = Number(value.replace(',', '.'));

	$('.cart').append(`
	<div class="promotion-box">
	  <div class="promotion-box__gift">
	  <img src="/arquivos/popup-promotion-gift.svg" alt="ícone de um presente" />
	  </div>
  
	  <div class="promotion-box__content">
		<p class="promotion-box__content__description">FALTAM</p>
		<span class="promotion-box__content__price">R$ ${value}</span>
		<p class="promotion-box__content__description">${firstPhrase.toUpperCase()}</p>
  
		<span class="promotion-box__content__reward">
		${productName}
		</span>
	  </div>
  
	  <a href="/">
		<button>CONTINUAR COMPRANDO</button>
	  </a>
	</div>
	`);

	// if user won the promotion gift
	if (currentCartValue <= 0) return $('.promotion-box').hide();
}
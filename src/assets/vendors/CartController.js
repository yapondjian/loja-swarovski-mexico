var cartController = function () {
    
    var allOrderFormSections = ['items', 'totalizers', 'clientProfileData', 'shippingData', 'paymentData', 'sellers', 'messages', 'marketingData', 'clientPreferencesData', 'storePreferencesData', 'giftRegistryData', 'ratesAndBenefitsData', 'openTextField', 'commercialConditionData', 'customData'];


    this.getItemsCart = function (fn){

        var _fn = (typeof fn === "function");
        
        $.getJSON('/api/checkout/pub/orderForm', function (response) {
            
            var cart = {};

            var quantity_cart = response.items.reduce( function (prevValue, currentValue) {

                return prevValue + currentValue.quantity;

            }, 0);
            
            if (response.totalizers.length > 1) {
                var sub = response.totalizers[0].value;
            } else {
                var sub = "0,00";
            }

            cart.resume = {
                'total_cart': response.value,
                'subtotal_cart': sub,
                'quantity_cart': quantity_cart
            };

            cart.items = response.items;

            if (_fn) {
                fn(cart);
            }

        }, function (error) {

            if(_fn) {
                fn(false, error);
            }

        });
        
    },
    this.addCart = function (data, fn) { //id do SKU e quantidade selecionada na prateleira
        
        var _this = this;
        
        if (!data || typeof data != "object") {
            
            return;
            
        }
    
        var order_form_id = vtexjs.checkout.orderForm.orderFormId;
        var addToCartRequest = {
            'orderItems': data.items,
            'expectedOrderFormSections': allOrderFormSections
        };

        _this.ajax('/api/checkout/pub/orderForm/' + order_form_id + '/items?sc=' + jssalesChannel, 'POST', addToCartRequest, true).then(function (response) {

            if(response == 'error') {

                console.log('deu  ruim')


            } else {

                fn(response);

            }

        });
        
    },
    this.updateCart = function (data, fn) {
        
        var _this = this;
    
        var order_form_id = vtexjs.checkout.orderForm.orderFormId;

        var addToCartRequest = {
            'orderItems': data.items,
            'noSplitItem': false,
            'expectedOrderFormSections': allOrderFormSections
        };
        
        _this.ajax('/api/checkout/pub/orderForm/' + order_form_id + '/items/update/', 'POST', addToCartRequest, true).then(function(response) {
            
           if (response == 'error') {
               console.error('deu ruim', response)
           } else {
               
               fn(response);
           }
            
        });
        
        return null;
        
    },
    this.removeItem = function (index, fn) {

        var _this = this;

        if (index === undefined) 
            return;

        index = index || 0;

        var data = [{
            'index': index,
            'quantity': 0
        }];

        var addToCartRequest = {
            'orderitems': data,
            'expectedOrderFormSections': allOrderFormSections,
            'noSplitItem': false
        };

        var order_form_id = vtexjs.checkout.orderForm.orderFormId;

        _this.ajax('/api/checkout/pub/orderForm/' + order_form_id + '/items/update', 'POST', addToCartRequest, true).then(function (response) {

            if(response == 'error') {
                console.log('deu ruim')
            } else {
                //console.log('deu bom')
                fn(response);
            }

        });

        return null;

    },
    this.addQuantityOnItem = function (items) {
        
        if(!items && !items.length) {
            
            return;
            
        }
        
        items = items.map(function (item) {
            
            item.quantity_item = 1;
            
            return item;
            
        });
        
        return items;
        
    },
    this.setPriceItems = function (response) {
        
        response.items = response.items.map(function (item) {
            
            return item;
            
        });
        
        return response;
        
    },
    this.calculateShipping = function (response, fn) {

        var _this = this;

        if(!response || typeof response != "object") {
            return;
        }

        var addToCartRequest = {
            'address': response.data,
            'expectedOrderFormSections': allOrderFormSections
        }

        var order_form_id = vtexjs.checkout.orderForm.orderFormId;

        _this.ajax('/api/checkout/pub/orderForm/' + order_form_id + '/attachments/shippingData', 'POST', addToCartRequest, true).then(function(response) {
           
            if(response == 'error') {
                console.log('erro')
            } else {
                //console.log('deu bom')
                // fn(response);
            }
            
        });


    },
    this.simulationShipping = function (response, fn) {

        var _this = this;

        var _callback = (typeof fn == "function");

        if (!response || typeof response != "object") {
            return;
        }

        var objShipping = {
            "country": response.data.country,
            "items": [{
                "id": response.data.idSku,
                "quantity": response.data.quantity,
                "seller": response.data.seller
            }],
            "postalCode": response.data.zipcode
        }

        _this.ajax('/api/checkout/pub/orderforms/simulation', 'POST', objShipping, true).then(function (response) {

            if (response == "error") {
                console.log('deu ruim')
            } else {
            
                if (_callback) {

                    fn(response);

                }
            }

        });


    },
    this.ajax = function(url, type, data, isStringify) {

        return new Promise (function(resolve) {

            if (!url || !type) {
            
                resolve('error');
                
            }

            var contentType, dataType;
            
            if (isStringify && typeof data === "object") {
                
                data = JSON.stringify(data);
                contentType = "application/json";
                dataType = "json";
                
            } else {
                
                contentType = "application/x-www-form-urlencoded; charset=UTF-8";
                dataType = "";
                
            }
            
            $.ajax({
                'url': url,
                'type': type,
                'contentType': contentType,
                'dataType': dataType,
                'data': (data) ? data : "",
                'success': function (response) {
                    
                    resolve(response);

                },
                'error': function (error) {
                    
                    // errorCallback(error);
                    
                    console.error('error', error)
                    
                }
                
            });

        });
        
    }
    
};


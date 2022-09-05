// register
var cartTemplate = `    
    <div class="cart__box" :class="{active: active}">    
        <div class="overlay-minicart"></div>    
        <div class="cart__content">            
            <div class="cart__header">
                <h2>Carrito de Compras</h2>
                <span class="close__cart" @click.stop.prevent="closeCart()"></span>
            </div><!-- /.block-header -->
            <div class="cart__group">
              <div class="cart__body">
                
                <div v-if="cart.amount == 0" class="cart__empty">
                    <div class="icon-prancheta">
                        <i class="ico_prancheta"></i>
                    </div>
                    
                    <div class="mini-cart_vazio">
                        <svg width="52" height="70" viewBox="0 0 16 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 6.47949H14C14.8284 6.47949 15.5 7.15106 15.5 7.97949V19.9795C15.5 20.8079 14.8284 21.4795 14 21.4795H2C1.17157 21.4795 0.5 20.8079 0.5 19.9795V7.97949C0.5 7.15106 1.17157 6.47949 2 6.47949Z" stroke="black"></path> 
                        <path d="M13.9996 6.57959H1.99961C1.22641 6.57959 0.599609 7.20639 0.599609 7.97959V19.9796C0.599609 20.7528 1.22641 21.3796 1.99961 21.3796H13.9996C14.7728 21.3796 15.3996 20.7528 15.3996 19.9796V7.97959C15.3996 7.20639 14.7728 6.57959 13.9996 6.57959Z" stroke="black" stroke-width="1.2"></path> 
                        <path d="M4.47598 7.78472C4.4813 7.70887 3.38293 0.905311 8.84299 1.28828C8.91784 1.29353 13.3884 1.39949 12.2784 8.33098" stroke="black" stroke-width="1.20054" stroke-linecap="round"></path>
                        </svg>
                        <div>
                          <h4>Su carrito está vacío.</h4>
                          <p>No hay artículos en tu cesta<br />Mímate con algo de brillo</p>
                        </div>
                    </div>
                </div>
                
                <ul v-else class="cart__products">
                    <li class="product--cart" v-for="(item, index) in cart.products" :data-index="index">
                        
                        <div class="product--image">
                            <img :src="item.image" :alt="item.name" />
                        </div><!-- /.product__image -->
                        <div class="product--group">
                          <div class="product--infos">
                            
                            <div class="product--infos-left">
                                <div v-if="item.price !== item.listPrice" class="product--discount-flag">
                                    <span class="flagDiscount"> {{ item.discount }}% OFF</span>
                                </div>
                                
                                <div class="product--name">
                                    <a :href="item.link">{{ item.name }}</a>
                                </div>
                                
                                <div class="product--specification">
                                    <span>Cod.: {{item.refid}}</span>
                                </div>
                            </div>
                            
                            <div class="product--infos-right">
                                <div class="product--price">                                  
                                  <div v-if="item.listPrice != item.price" class="listPrice">
                                      <span class="old-price">
                                          <del>{{ item.listPrice | removeCents }}</del>
                                      </span>
                                      <span v-if="item.price !== undefined" class="best-price">{{ item.price | removeCents }}</span>
                                  </div>
                                  
                                  <div v-else class="bestPrice">
                                      <span class="best-price">{{ item.price | removeCents }}</span>
                                  </div>
                                </div><!-- /.product__price -->                                
                            </div>
                            
                          </div><!-- /.product__infos -->
                                                  
                          <div class="product--quantity">
                              <span>Cantidad:</span>
                              <div>
                                <a href="javascript:void(0)" class="minus" @click.stop.prevent="handleMinusToCart(item, index)">&#45;</a>
                              
                                <input type="text" class="form__field increment__field" v-model="item.quantity" disabled/>
                              
                                <a href="javascript:void(0)" class="plus" @click.stop.prevent="handlePlusToCart(item, index)">&#43;</a>
                              </div>

                              <div>
                                <a href="#" class="product__remove" @click.stop.prevent="removeItemCart(index)">
                                  <i class="ico_remove"></i>
                                </a>
                              </div>
                          </div><!-- /.product__quantity -->
                                                      
                      </div>  
                        
                    </li><!-- /.product-checkout -->
                </ul><!-- /.products cart__products -->
                
              </div><!-- /.cart__body -->
                        
              <div v-if="cart.amount != 0" class="cart__foot">
                
                <div class="cart__foot-cupon">

                    <span>Cupom de desconto:</span>

                    <fieldset>
                        <input type="text" id="txtCoupon" v-model="coupon" name="coupon" placeholder="Digite o cupom" />
                        
                        <input type="button" id="btnCoupon" value="OK" @click.stop.prevent="addCoupon()" />

                    </fieldset>

                </div>
                
                <div class="cart__foot-shipping">
                    <span>Calcule o frete:</span>
                    <fieldset>
                        <input type="text" name="zipcode" id="txtShipping" maxlength="8" v-model="zipcode" placeholder="Digite o CEP" />
                        <small v-if="cannotBeDelivered == true">Não entregamos para este CEP</small>
                        
                        <input type="button" v-if="zipcode.length == 8" id="btnCalculateShipping" class="active" value="OK" @click.stop.prevent="checkShipping()" />
                        
                        <input type="button" v-else id="btnCalculateShipping" class="inactive" disabled="disabled" value="OK" />
                    </fieldset>
                </div>
                
                <div class="cart__foot-inner">
                    
                    <div class="cart__foot-content">
                        
                        <h4>Subtotal: <span>{{ cart.subTotalPrice | removeCents}}</span></h4>

                        <h4 v-if="cart.discount != null">Descuento: <span>{{cart.discount}}</span></h4>
                        
                        <!-- <h4 v-if="cart.shippingValue != null">Frete: {{ cart.shippingValue }}</h4> -->
                        <!-- <h4 v-else>Frete: $ 0, 00</h4> -->
                        
                        <h4 v-if="cart.shippingValue != null || cart.discount != null">Total: <span>{{ cart.totalPrice }}</span></h4>
                        <h4 v-else>Total: <span>{{ cart.subTotalPrice | removeCents}}</span></h4>
                        
                        
                    </div><!-- /.cart__foot-content -->
                    
                </div><!-- /.cart__foot-inner -->
                
                <a href="javascript:void(0)" class="cart__foot-btn btn-close"  @click.stop.prevent="closeCart()">Seguir comprando</a>
                <a href="/checkout" class="cart__foot-btn btn-go-checkout">Finalizar compra</a>                
              </div><!-- /.cart__foot -->

            </div>
            
        </div><!-- /.cart__content -->
    </div><!-- /.cart__box -->
`;

Vue.component("minicart-component", {
  template: cartTemplate,
  data() {
    return {
      cart: {
        show: false,
        products: [],
        amount: null,
        subTotalPrice: null,
        totalPrice: 0.0,
        shippingValue: null,
        discount: null,
      },
      zipcode: "",
      coupon: "",
      cannotBeDelivered: false,
      active: false,
    };
  },
  created() {
    this.getProducts();
  },
  filters: {
    removeCents: function (e) {
      return e === null || e === undefined ? false : e.replace(/\.00$/, "");
    },
  },
  methods: {
    openCart() {
      this.active = true;
      this.$forceUpdate();

      var _this = this;
      if ($(".overlay-minicart.active").length) {
        let dataLayerObj = {
          event: "Click_Preview_Carrinho",
          products: _this.cart.products,
          amount: _this.cart.amount == 0 ? "Carrinho vazio" : _this.cart.amount,
          subTotalPrice: _this.cart.subTotalPrice,
          totalPrice: _this.cart.totalPrice,
          shippingValue: _this.cart.amount,
          discount: _this.cart.discount,
        };
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(dataLayerObj);
      }
    },
    closeCart() {
      this.active = false;
      document.querySelector(".cart__box").classList.remove("active");
      document.querySelector(".sy-header").classList.remove("active");
      document.querySelector(".overlay-minicart").classList.remove("active");
      document.querySelector("body").classList.remove("componente-active");
      document.querySelector("main.wrap").classList.remove("componente-active");

      this.$forceUpdate();
    },
    getProducts() {
      var _this = this;

      vtexjs.checkout.getOrderForm().then((orderForm) => {
        var cartCtrl = new cartController();

        cartCtrl.getItemsCart(function (response) {
          if (!response) {
            return;
          }

          _this.buildResponseItemsCart(response, cartCtrl);
        });
      });
    },
    buildResponseItemsCart(response, cart_ctrl) {
      var _this = this;

      if (!response) {
        return;
      }

      var cartItems = cart_ctrl.setPriceItems(response);

      cartItems.items = cart_ctrl.addQuantityOnItem(cartItems.items);

      _this.cart.products = [];

      cartItems.items.filter(function (product) {
        let sellingPriceFormated = _this.formatMoney(
          product.sellingPrice / 100,
          2,
          ".",
          ",",
          "$"
        );
        let listPriceFormated = _this.formatMoney(
          product.listPrice / 100,
          2,
          ".",
          ",",
          "$"
        );

        return _this.cart.products.push({
          sku: product.id,
          image: product.imageUrl.replace("-80-80/", "-140-140/"),
          listPrice: listPriceFormated,
          price: sellingPriceFormated,
          discount: (100 - (sellingPriceFormated * 100) / listPriceFormated)
            .toFixed(0)
            .toString(),
          name: product.name,
          quantity: product.quantity,
          link: product.detailUrl,
          id: product.id,
          seller: product.seller,
          refid: product.refId,
        });
      });

      vtexjs.checkout.getOrderForm().then(function (orderForm) {
        _this.cart.amount = vtexjs.checkout.orderForm.items.length;

        var el = document.querySelectorAll(".sy-header__nav--cart-amount");

        var items = orderForm.items;
        var sum = 0;
        var total = 0;
        items.forEach(function (item) {
          total = sum += item.quantity;
        });

        for (var i = 0; i < el.length; i++) {
          el[i].innerText = total;
        }

        var totalValue = vtexjs.checkout.orderForm.value;

        document
          .querySelectorAll(".cart__foot-content h4 span")
          .forEach(function (item) {
            item.innerText = _this
              .formatMoney(totalValue / 100, 2, ".", ",", "$")
              .replace(/\.00$/, "");
          });

        let qttotal = vtexjs.checkout.orderForm.items.reduce(function (i, el) {
          return i + el.price;
        }, 0);

        _this.cart.subTotalPrice = _this.formatMoney(
          qttotal / 100,
          2,
          ".",
          ",",
          "$"
        );

        for (var i = 0; i < orderForm.totalizers.length; i++) {
          if (orderForm.totalizers[i].id == "Shipping") {
            _this.cart.shippingValue = orderForm.totalizers[i].value;
          }

          if (orderForm.totalizers[i].id == "Discounts") {
            _this.cart.discount = _this.formatMoney(
              orderForm.totalizers[i].value / 100,
              2,
              ".",
              ",",
              "$"
            );
          }
        }

        if (_this.cart.shippingValue != null) {
          _this.cart.shippingValue = _this.formatMoney(
            _this.cart.shippingValue / 100,
            2,
            ".",
            ",",
            "$"
          );
          _this.cart.totalPrice = _this.formatMoney(
            orderForm.value / 100,
            2,
            ".",
            ",",
            "$"
          );
        }

        if (_this.cart.discount !== undefined) {
          _this.cart.discount = _this.cart.discount;
          _this.cart.totalPrice = _this.formatMoney(
            orderForm.value / 100,
            2,
            ".",
            ",",
            "$"
          );
        }
      });

      return null;
    },
    addSkuToCart(data, fn) {
      var _this = this;

      if (!data) {
        return;
      }

      var cartCtrl = new cartController();

      var data = {
        id: parseInt(data.idSKU),
        quantity: parseInt(data.qnty),
        seller: "1",
      };

      cartCtrl.addCart(
        {
          items: [data],
        },
        function (response) {
          _this.buildResponseItemsCart(response, cartCtrl);

          fn(response);
        }
      );
    },
    updateItemCart(item, index) {
      if (!item) {
        return;
      }

      var cartCtrl = new cartController();

      var data = {
        index: index,
        quantity: item.quantity,
      };

      cartCtrl.updateCart(
        {
          items: [data],
        },
        (response) => {
          if (!response) {
            return;
          }

          this.buildResponseItemsCart(response, cartCtrl);
        }
      );
    },
    removeItemCart(index) {
      var _this = this;
      let elementToRemove = vtexjs.checkout.orderForm.items[index];

      var cartCtrl = new cartController();

      cartCtrl.removeItem(index, function (response) {
        if (!response) return;

        _this.buildResponseItemsCart(response, cartCtrl);
      });

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "removeFromCart",
        ecommerce: {
          remove: {
            actionField: {
              list: "Remoção de Produto Minicart",
            },
            product: [
              {
                name: elementToRemove.name,
                id: elementToRemove.id,
                brand: "Swarovski",
                quantity: elementToRemove.quantity,
              },
            ],
          },
        },
      });
    },
    changeQuantity(id, type) {
      if (!id || !type || !$(".item-" + id).find("a.plus").length) {
        return;
      }

      if (type == "plus") {
        $(".item-" + id)
          .find("a.plus")[0]
          .click();
      } else if (type == "minus") {
        $(".item-" + id)
          .find("a.minus")[0]
          .click();
      }
    },
    handleMinusToCart(item, index) {
      var _this = this;

      if (!item) return;

      this.changeQuantity(item.id, "minus");

      item.quantity = parseInt(item.quantity) - 1;

      if (item.quantity <= 0) item.quantity = 1;

      _this.updateItemCart(item, index);

      return null;
    },
    handlePlusToCart(item, index) {
      let elementToUpdate = vtexjs.checkout.orderForm.items[index];

      var _this = this;

      if (!item) return;

      this.changeQuantity(item.id, "plus");

      item.quantity = parseInt(item.quantity) + 1;
      _this.updateItemCart(item, index);

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "AddToCart",
        currencyCode: "MXN",
        product: [
          {
            name: elementToUpdate.name,
            id: elementToUpdate.id,
            brand: "Swarovski",
            quantity: elementToUpdate.quantity,
          },
        ],
      });

      return null;
    },
    shippingCalculate(postalCode) {
      var _this = this;
      var cartCtrl = new cartController();

      var data = {
        addressType: "residential",
        country: "BRA",
        postalCode: postalCode,
      };

      cartCtrl.calculateShipping(
        {
          data: data,
        },
        function (response) {
          fn(response);
        }
      );
    },
    checkShipping() {
      var _this = this;

      var cartCtrl = new cartController();

      vtexjs.checkout.getOrderForm().then(function (orderForm) {
        if (orderForm.items.length > 0) {
          cartCtrl.simulationShipping(
            {
              data: {
                country: "BRA",
                idSku: orderForm.items[0].id,
                quantity: orderForm.items[0].quantity,
                seller: orderForm.sellers[0].id,
                zipcode: _this.zipcode,
              },
            },
            function (response) {
              console.log("retorno -> ", response);

              if (!response) return;

              if (response.items[0].availability !== "cannotBeDelivered") {
                _this.cannotBeDelivered = false;

                document
                  .getElementById("txtShipping")
                  .classList.remove("cannotBeDelivered");

                var postalCode = _this.zipcode;

                _this.shippingCalculate(postalCode);
              } else {
                _this.cannotBeDelivered = true;

                console.log("não tá disponivel");

                document
                  .getElementById("txtShipping")
                  .classList.add("cannotBeDelivered");
              }
            }
          );
        }
      });
    },
    addCoupon() {
      var _this = this;

      vtexjs.checkout
        .addDiscountCoupon(_this.coupon)
        .then(function (orderForm) {
          for (var i = 0; i < orderForm.totalizers.length; i++) {
            if (orderForm.totalizers[i].id == "Discounts") {
              _this.cart.discount = _this.formatMoney(
                orderForm.totalizers[i].value / 100,
                2,
                ".",
                ",",
                "$"
              );
            }
          }

          _this.cart.discount = _this.formatMoney(
            _this.cart.discount / 100,
            2,
            ".",
            ",",
            "$"
          );
          _this.cart.totalPrice = _this.formatMoney(
            orderForm.value / 100,
            2,
            ".",
            ",",
            "$"
          );
        });
    },
    formatMoney(number, decimals, dec_point, thousands_sep, symbol) {
      if (!number || !decimals || !dec_point || !thousands_sep || !symbol)
        return;

      number = (number + "").replace(",", "").replace(" ", "");

      let n = !isFinite(+number) ? 0 : +number,
        prec = !isFinite(+decimals) ? 0 : Math.abs(decimals),
        sep = typeof thousands_sep === "undefined" ? "," : thousands_sep,
        dec = typeof dec_point === "undefined" ? "." : dec_point,
        s = "",
        toFixedFix = function (n, prec) {
          let k = Math.pow(10, prec);
          return "" + Math.round(n * k) / k;
        };

      s = (prec ? toFixedFix(n, prec) : "" + Math.round(n)).split(".");
      if (s[0].length > 3) {
        s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep);
      }

      if ((s[1] || "").length < prec) {
        s[1] = s[1] || "";
        s[1] += new Array(prec - s[1].length + 1).join("0");
      }

      return symbol + " " + s.join(dec);
    },
  },
});

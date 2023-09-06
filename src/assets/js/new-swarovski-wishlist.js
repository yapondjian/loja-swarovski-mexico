const WISHLIST = {
  init: function () {
    WISHLIST.wishlistFunctions();
  },

  options: {
    dataEntity: "WL",
    shelfItemClass: ".swa-product-shelf",
    addButtonClass: ".wishlist-button",
  },

  userInfo: {
    name: "",
    mail: "",
    logged: false,
  },

  wishlistID: "",
  listItems: "",

  wishlistFunctions: () => {
    WISHLIST.userProfileInfos();
    WISHLIST.onClickAddButton();
    WISHLIST.onClickRemoveButton();
    WISHLIST.observeURL();
    WISHLIST.myaccountMenu();

    $(document).on("wishlistPopulated", function () {
      WISHLIST.colorizeIcon();
    });
  },

  userProfileInfos: () => {
    return new Promise((resolve) => {
      $.get("/no-cache/profileSystem/getProfile").success(function (response) {
        if (response.UserId) {
          WISHLIST.userInfo.name =
            `${response.FirstName} ${response.LastName}` || "";
          WISHLIST.userInfo.mail = response.Email;
          WISHLIST.userInfo.logged = true;

          WISHLIST.GET_masterDataItems(WISHLIST.userInfo.mail);
        }

        resolve(response);
      });
    });
  },

  GET_masterDataItems: (email = WISHLIST.userInfo.mail) => {
    return new Promise((resolve) => {
      $.ajax({
        type: "GET",
        cache: false,
        url: `/api/dataentities/${WISHLIST.options.dataEntity}/search`,
        data: `email=${email}&_fields=email,skuIds,id`,
        success: function (response) {
          // console.log("🚀 ~ file: new-swarovski-wishlist.js ~ line 75 ~ returnnewPromise ~ response", response)

          if (response.length || response.length > 0) {
            // console.log("IF Quantidade:", response.length)
            const valueFiltered =
              response.length > 1
                ? response.filter((item) => {
                    return item.skuIds != "";
                  })
                : response;
            // console.log("🚀 ~ file: new-swarovski-wishlist.js:66 ~ valueFiltered ~ valueFiltered", valueFiltered)

            WISHLIST.wishlistID = valueFiltered[0].id;

            localStorage.setItem("wishlist_id", valueFiltered[0].id);

            if (valueFiltered[0].skuIds != null) {
              WISHLIST.listItems = JSON.stringify(valueFiltered[0].skuIds);
              window.localStorage.setItem(
                "wishlist_items",
                JSON.stringify(valueFiltered[0].skuIds)
              );
              WISHLIST.updateCountIcon(valueFiltered[0].skuIds);
            } else {
              WISHLIST.updateCountIcon([]);
              WISHLIST.emptyContent();
            }

            $(document).trigger("wishlistPopulated");
            window.localStorage.removeItem("userCreate");
          } else if (window.localStorage.getItem("userCreate") != "true") {
            // console.log("ELSE Quantidade:", response.length)
            WISHLIST.CREATE_masterDataItems();
          }

          resolve(response);
        },
        error: function (err) {
          console.log("❌ Wishlist error", err);
        },
      });
    });
  },

  CREATE_masterDataItems: (email = WISHLIST.userInfo.mail) => {
    var data = { email: email, skuIds: "", name: WISHLIST.userInfo.name };

    const options = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    };

    fetch("/api/dataentities/WL/documents", options)
      .then((response) => response.json())
      .then((response) => {
        // console.log("Create item in table", response)
        // console.log("USUÁRIO CRIADO COM SUCESSO")
        window.localStorage.setItem("userCreate", "true");
      })
      .catch((err) => console.error(err));
  },

  PATCH_masterDataItems: (newWishlistObject) => {
    let data = {
      id: WISHLIST.wishlistID,
      email: WISHLIST.userInfo.mail,
      skuIds: newWishlistObject,
      name: WISHLIST.userInfo.name,
    };
    // console.log("🚀 ~ file: new-swarovski-wishlist.js ~ line 134 ~ data", data.skuIds)

    $.ajax({
      type: "PATCH",
      url: `/api/dataentities/${WISHLIST.options.dataEntity}/documents`,
      data: JSON.stringify(data),
      dataType: "json",
      contentType: "application/json",
      success: function (response) {
        // console.log("🚀 ~ file: new-swarovski-wishlist.js ~ line 89 ~ response", response)
        localStorage.setItem("wishlist_items", data.skuIds);
        WISHLIST.updateCountIcon(data.skuIds);

        $(document).trigger("wishlistPopulated");

        console.log("User Update => wishlistPopulated");
      },
      error: function (err) {
        console.log("❌ Wishlist error", err);
      },
    });
  },

  GET_localstorage: () => {
    return localStorage.getItem("wishlist_items");
  },

  updateCountIcon: (quantity) => {
    let qty = quantity.length || 0;
    // console.log("🚀 ~ file: new-swarovski-wishlist.js ~ line 150 ~ qty", qty)
    $(".wishlist__btn-badge").text(qty);
  },

  getWishlistFromLocalStorage: () => {
    return JSON.parse(window.localStorage.getItem("wishlist_items"));
  },

  checkLogin: () => {
    if (!WISHLIST.userInfo.logged) {
      newSwarovskiLogin.setMenuLogin();
      return false;
    }
  },

  removeItem: (skuId) => {
    WISHLIST.GET_masterDataItems().then(function (resp) {
      var filtered = JSON.parse(WISHLIST.listItems).filter(
        (el) => el.id != skuId
      );

      WISHLIST.listItems = JSON.stringify(filtered);

      WISHLIST.PATCH_masterDataItems(filtered);

      // console.log("removendo item de wishlist");
    });
  },

  onClickAddButton: () => {
    $("body").on(
      "click",
      `${WISHLIST.options.addButtonClass}:not(.active)`,
      function () {
        if (!WISHLIST.userInfo.logged) {
          newSwarovskiLogin.setMenuLogin();
          return false;
        }

        var dataSku = $(this).data("skuid");
        // console.log("🚀 ~ file: new-swarovski-wishlist.js ~ line 193 ~ $ ~ dataSku", dataSku)

        // var listItem = JSON.parse(WISHLIST.listItems)

        WISHLIST.getProductInfoById(dataSku);

        $(this).addClass("disabled");
        // $(".wishlist-button").addClass("disabled")

        setTimeout(() => {
          $(this).removeClass("disabled");
          // $(".wishlist-button").removeClass("disabled")
        }, 1500);

        // $(document).trigger('wishlistPopulated')
      }
    );
  },

  onClickRemoveButton: () => {
    $("body").on(
      "click",
      `${WISHLIST.options.addButtonClass}.active`,
      function () {
        if (!WISHLIST.userInfo.logged) {
          newSwarovskiLogin.setMenuLogin();
          return false;
        }

        var dataSku = $(this).data("skuid");

        var listItem = JSON.parse(WISHLIST.listItems);

        listItem.find((item) => {
          if (item.id == dataSku) {
            WISHLIST.removeItem(dataSku);
            $(this).removeClass("active");
            $(".wishlist-page", this).parents("li").slideUp();

            $(this).addClass("disabled");
            setTimeout(() => {
              $(this).removeClass("disabled");
            }, 2000);
          }
        });

        // $(document).trigger('wishlistPopulated')
      }
    );
  },

  getProductInfoById: (skuId) => {
    WISHLIST.GET_masterDataItems().then(function (resp) {
      $.ajax({
        type: "GET",
        url: "/api/catalog_system/pub/products/search",
        data: "fq=skuId:" + skuId,
      }).done(function (resp) {
        // console.log("🚀 ~ file: new-swarovski-wishlist.js ~ line 247 ~ WISHLIST.GET_masterDataItems ~ resp", resp)
        if (resp.length) {
          let newProduct = {
            id: skuId.toString(),
            img: resp[0].items[0].images[0].imageUrl,
            description: resp[0].productName,
          };

          if (WISHLIST.listItems.length == 0) {
            WISHLIST.PATCH_masterDataItems([newProduct]);
            // console.log("Adicionando item de wishlist");
            return false;
          }

          var listItem = JSON.parse(WISHLIST.listItems) || [];
          var addItem = listItem?.concat([newProduct]);
          // console.log("🚀 ~ file: new-swarovski-wishlist.js ~ line 141 ~ addItem ~ addItem", addItem)

          WISHLIST.listItems = JSON.stringify(addItem);

          WISHLIST.PATCH_masterDataItems(addItem);

          // console.log("Adicionando item de wishlist");
        }
      });
    });
  },

  colorizeIcon: () => {
    if (
      !WISHLIST.listItems ||
      WISHLIST.listItems.length == 0 ||
      WISHLIST.listItems == "[]"
    ) {
      $(`.wishlist-button`).removeClass("active");
      return false;
    }

    let listItems = JSON.parse(WISHLIST.listItems) || "";

    if (!listItems || listItems.length == 0) {
      return false;
    }

    $(`.wishlist-button`).removeClass("active");
    listItems.map((item) => {
      $(`.wishlist-button[data-skuid="${item.id}"]`).addClass("active");
    });
  },

  myaccountMenu: () => {
    var waitForEl = function (selector, callback) {
      if (jQuery(selector).length) {
        callback();
      } else {
        setTimeout(function () {
          waitForEl(selector, callback);
        }, 100);
      }
    };

    var buttonWishlist = `
      <a class="account-link-wishlist vtex-account_menu-link f6 no-underline db hover-near-black pv5 mv3 pl5 bl bw2 nowrap c-muted-1 b--transparent" href="/_secure/wishlist">
          <span>Wishlist</span>
      </a>`;

    waitForEl(".vtex-account_menu-link[href='#/orders']", function () {
      if ($(".account-link-wishlist")[0]) {
        return false;
      }
      $(buttonWishlist).insertAfter(".vtex-account_menu-link[href='#/orders']");
    });
  },
  emptyContent: () => {
    let htmlEmpty = ` 
    <div class="category__showcase col-md-12">
      <div class="main">
          <div class="vitrine resultItemsWrapper">
              <div id="" class="shelf">
                  <div class="wishlist__empty mw-560 text-center hidden">
                      <p class="wishlist__empty-title">¡No hay productos en tu lista de deseos!</p>
                      <p class="wishlist__empty-text">
                          Para agregar productos, simplemente haga clic en el icono del corazón en el abajo a la derecha de tu producto favorito.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  </div>
  `;

    $(".category__content .shelf").html(htmlEmpty);
  },
  observeURL: () => {
    $(window).bind("hashchange", function () {
      $(document).ajaxStop(function () {
        // $(document).trigger('wishlistPopulated')
      });
    });
  },
};

$(document).ready(function () {
  WISHLIST.init();
});

// $( document ).ajaxStop(function() {
//   $(document).trigger('wishlistPopulated')
// });

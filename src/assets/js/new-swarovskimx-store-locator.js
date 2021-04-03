"use strict";
var storeLocator = {
  getStates: function a() {
    $.ajax({
      url: "https://gtwdev.synapcom.com.br/swarovski/store-locator-chile/get-states.php",
      success: function d(a) {
        if ("error" != a.trim()) {
          var b = JSON.parse(a);
          $("#store-locator-state").append("<option value=\"\">Seleccione un estado</option>");
          for (var c = 0; c < b.length; c++)
            $("#store-locator-state").append("<option value=\"" + b[c] + "\">" + b[c] + "</option>");
          $("#store-locator-state").css("visibility", "visible")
        } else
          alert("Se ha producido un error, por favor int\xE9ntelo de nuevo")
      },
      fail: function a() {
        alert("Se ha producido un error, por favor int\xE9ntelo de nuevo")
      }
    })
  },
  getCities: function b(a) {
    $.post("https://gtwdev.synapcom.com.br/swarovski/store-locator-chile/get-cities.php", {
      state: a
    }, function (a) {
      if ("error" != a.trim()) {
        var b = JSON.parse(a);
        $("#store-locator-city").html(""),
          $("#store-locator-city").append("<option value=\"\">Seleccione una ciudad</option>");
        for (var c = 0; c < b.length; c++)
          $("#store-locator-city").append("<option value=\"" + b[c] + "\">" + b[c] + "</option>");
        $("#store-locator-city").css("visibility", "visible")
      } else
        alert("Se ha producido un error, por favor int\xE9ntelo de nuevo")
    })
  },
  getStores: function b(a) {
    $.post("https://gtwdev.synapcom.com.br/swarovski/store-locator-chile/get-stores.php", {
      city: a
    }, function (a) {
      if ("error" != a.trim()) {
        $("#stores-result").html("");
        for (var b, c = JSON.parse(a), d = 0; d < c.length; d++)
          b = "",
          b += "<div class=\"store-result\">",
          b += "   <div class=\"store-name\"><h3>" + c[d].name + "</h3></div>",
          b += "   <div class=\"store-address\">DIRECCI\xD3N: " + c[d].address + ", " + c[d].city + " - " + c[d].state + "</div>",
          b += "   <div class=\"store-zipcode\">C\xD3DIGO POSTAL: " + c[d].zipcode + "</div>",
          b += "   <div class=\"store-contact\">CONTACTO: " + c[d].contactInfo + "</div>",
          b += "   <div class=\"store-hours\">HOR\xC1RIO DE FUNCIONAMENTO: " + c[d].operatingHours + "</div>",
          b += "   <div class=\"store-map\">" + c[d].mapsiframe + "</div>",
          b += "</div>",
          $("#stores-result").append(b)
      }
    })
  }
};

$("#store-locator-state").on("change", function () {
    var a = $(this).val();
    a ? storeLocator.getCities(a) : alert("Seleccione un estado para encontrar una tienda")
  }),
  $("#store-locator-city").on("change", function () {
    var a = $(this).val();
    a ? storeLocator.getStores(a) : alert("Seleccione una ciudad para encontrar una tienda")
  }),
  $(function () {
    storeLocator.getStates()
  });
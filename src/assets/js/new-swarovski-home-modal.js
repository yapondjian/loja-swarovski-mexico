var $doc = $(document);

var newSwarovskiHomeModal = {
  init: function () {
    this.HomeModal();
    this.CheckHomeModal();
  },

  criarCookie: function (nome, valor, horas) {
    var date = new Date();
    date.setTime(date.getTime() + (horas * 60 * 60 * 1000));
    var expires = "; expires=" + date.toGMTString();
    document.cookie = nome + "=" + valor + expires + "; path=/";
  },

  getCookie: function(nome) {
    var nomeEQ = nome + "=";
    var cookies = document.cookie.split(';');
    for(var i = 0; i < cookies.length; i++) {
        var cookie = cookies[i];
        while (cookie.charAt(0) == ' ') {
            cookie = cookie.substring(1);
        }
        if (cookie.indexOf(nomeEQ) == 0) {
            return cookie.substring(nomeEQ.length, cookie.length);
        }
    }
    return null;
  },

  HomeModal: function () {
    $("#home-modal-closeButton").click(function (event) {
      event.stopPropagation();
      $("#home-modal-container").hide();
      newSwarovskiHomeModal.criarCookie("home-modal-closed", "true", 24)
      // $("body").css("overflow", "auto");
    });

    $("#home-modal-container").click(function (event) {
      if (event.target.id === "home-modal-container") {
        $(this).hide();
        newSwarovskiHomeModal.criarCookie("home-modal-closed", "true", 24)
        // $("body").css("overflow", "auto");
      }
    });
  },

  CheckHomeModal: function () {
    if (!newSwarovskiHomeModal.getCookie("home-modal-closed")) {
      $("#home-modal-container").css("display", "flex");
      // $("body").css("background", "hidden");
    }
  },
};

function HomeModalGetClient(callback) {
  $.ajax({
    url: `/api/dataentities/PC/search?_fields=email&_where=email=${$(
      "#home-modal-email"
    ).val()}`,
    type: "GET",
    success: function (data) {
      if (!data || data.length === 0) {
        callback(data && data.length > 0);
      } else {
        $("#home-modal-msg").text("Email ya registrado.");
      }
    },
    error: function (error) {
      console.error("Erro na requisição:", error);
      callback(false);
    },
  });
}

$(".home-modal-form").on("submit", function (e) {
  e.preventDefault();
  const email = $("#home-modal-email").val();
  const terms = $("#home-modal-checkbox").prop("checked");

  HomeModalGetClient(function (hasRegister) {
    if (!hasRegister) {
      const data = { email, terms };
      $.ajax({
        url: "/api/dataentities/PC/documents",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify(data),
        headers: {
          Accept: "application/vnd.vtex.ds.v10+json",
        },
        success: function () {
          $(".home-modal-content").html(
            `<p class="home-modal-msg">Gracias por registrarte! Ahora formas parte del Club Swarovki.</p>`
          );
          newSwarovskiHomeModal.criarCookie("home-modal-closed", "true", 24)
        },
        error: function (error) {
          console.error("Erro:", error);
        },
      });
    }
  });
});

$doc.ready(function () {
  newSwarovskiHomeModal.init();
});

var $doc = $(document);

var newSwarovskiHomeModal = {
  init: function () {
    this.HomeModal();
    this.CheckHomeModal();
  },
  HomeModal: function () {
    $("#home-modal-closeButton").click(function (event) {
      event.stopPropagation();
      $("#home-modal-container").hide();
      sessionStorage.setItem("home-modal-closed", "true");
      $("body").css("overflow", "auto");
    });

    $("#home-modal-container").click(function (event) {
      if (event.target.id === "home-modal-container") {
        $(this).hide();
        sessionStorage.setItem("home-modal-closed", "true");
        $("body").css("overflow", "auto");
      }
    });
  },

  CheckHomeModal: function () {
    if (!sessionStorage.getItem("home-modal-closed")) {
      $("#home-modal-container").css("display", "flex");
      $("body").css("overflow", "hidden");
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
        $("#home-modal-msg").text("Email já cadastrado.");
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
            `<p class="home-modal-msg">Obrigado por se inscrever! Agora você faz parte do Club Swarovki.</p>`
          );
          sessionStorage.setItem("home-modal-closed", "true");
        },
        error: function (error) {
          console.error("Erro na requisição:", error);
        },
      });
    }
  });
});

$doc.ready(function () {
  newSwarovskiHomeModal.init();
});

"use strict";
var $doc = $(document)
  , $win = $(window)
  , $corpPage = $("body").hasClass("brand-campaign")
  , newSwarovskiCorporate = {
    init: function() {
        this.carrosselColecao(),
        this.carrosselBannerVertical(),
        this.slideBanner()
    },
    carrosselColecao: function() {
        600 > $(window).width() && ($(".prateleira-categoria ul").css("grid-template-columns", "1fr"),
        $(".prateleira-categoria ul li").css("margin", "5px"),
        $(".prateleira-categoria ul").slick({
            slidesToShow: 2,
            slidesToScroll: 1,
            arrows: !1,
            autoplay: !0,
            autoplaySpeed: 3e3,
            dots: !1,
            infinite: !1
        }))
    },
    slideBanner: function() {
        $(".home-banners--slide").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: !0,
            autoplay: !0,
            autoplaySpeed: 3e3,
            dots: !0,
            infinite: !1,
            responsive: [{
                breakpoint: 1080,
                settings: {
                    arrows: !1,
                    dots: !0
                }
            }]
        })
    },
    carrosselBannerVertical: function() {
        $(".home-banners-vertical").slick({
            responsive: [{
                breakpoint: 3e3,
                settings: "unslick"
            }, {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: !0,
                    centerPadding: "50px",
                    arrows: !1,
                    autoplay: !0,
                    autoplaySpeed: 5e3,
                    pauseOnFocus: !1,
                    pauseOnHover: !1,
                    dots: !0,
                    infinite: !0
                }
            }]
        })
    },
    youtube: function() {
        function e(e) {
            e.target.playVideo()
        }
        function a(e) {
            e.data,
            YT.PlayerState.PLAYING
        }
        window.YT.ready((function() {
            new window.YT.Player("player",{
                height: "390",
                width: "640",
                videoId: "J3Tf1083PRU",
                playerVars: {
                    mute: 1,
                    autoplay: 1,
                    playsinline: 1,
                    controls: 0,
                    autohide: 2,
                    wmode: "opaque",
                    showinfo: 0,
                    loop: 1,
                    rel: 0,
                    version: 3,
                    iv_load_policy: 3,
                    showsearch: 0,
                    modestbranding: 1,
                    theme: "dark",
                    playlist: "J3Tf1083PRU"
                },
                events: {
                    onReady: e,
                    onStateChange: a
                }
            })
        }
        ))
    }
}
  , newSwarovskiCorporateForm = {
    init: function() {
        this.maskInputs(),
        this.checkForm(),
        this.numberInputFuncionarios()
    },
    numberInputFuncionarios: function() {
        document.querySelector('input[name="funcionarios"]').addEventListener("keypress", (function(e) {
            (8 != e.which && 0 != e.which && e.which < 48 || e.which > 57) && e.preventDefault()
        }
        ))
    },
    maskInputs: function() {
        $("#corporate input[name=telefone]").mask("+52 00-0000-0000")
    },
    checkForm: function() {
        $('#corporate input[type="submit"]').on("click", (function(e) {
            e.preventDefault(),
            newSwarovskiCorporateForm.validateForm()
        }
        ))
    },
    validateForm: function() {
        var e = $("#corporate textarea").val();
        /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/.test($("#corporate input[name=email]").val()) ? "" != $("#corporate input[name=nome]").val() ? "" != $("#corporate input[name=sobrenome]").val() ? "" != $("#corporate input[name=telefone]").val() ? "" != $("#corporate input[name=empresa]").val() ? "" != $("#corporate input[name=atividade]").val() ? "" != $("#corporate input[name=cargo]").val() ? "" != $("#corporate input[name=funcionarios]").val() ? "" != e ? newSwarovskiCorporateForm.submitForm() : Swal.fire("Por favor, insira sua mensagem") : Swal.fire("Por favor, insira a quantidade de funcionários") : Swal.fire("Por favor, insira seu cargo") : Swal.fire("Por favor, insira a atividade") : Swal.fire("Por favor, insira a empresa") : Swal.fire("Por favor, insira seu telefone") : Swal.fire("Por favor, insira seu sobrenome") : Swal.fire("Por favor, insira seu nome") : Swal.fire("Por favor, insira um e-mail válido")
    },
    submitForm: function() {
        var e = {
            data: (new Date).toLocaleDateString("es-MX"),
            nome: $("#corporate input[name=nome]").val(),
            sobrenome: $("#corporate input[name=sobrenome]").val(),
            email: $("#corporate input[name=email]").val(),
            telefone: $("#corporate input[name=telefone]").val(),
            empresa: $("#corporate input[name=empresa]").val(),
            atividade_empresa: $("#corporate input[name=atividade]").val(),
            cargo: $("#corporate input[name=cargo]").val(),
            numero_funcionarios: $("#corporate input[name=funcionarios]").val(),
            mensagem: $("#corporate textarea[name=mensagem]").val()
        };
        fetch("/api/dataentities/CG/documents", {
            headers: {
                Accept: "application/vnd.vtex.ds.v10+json",
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify(e)
        }).then((function(e) {
            Swal.fire("Registrado correctamente! Espera nuestro contacto."),
            $('#corporate input:not([type="submit"]), #corporate textarea').val("")
        }
        ))
    }
};
$doc.ready((function() {
    $corpPage ? newSwarovskiCorporate.init() : newSwarovskiCorporateForm.init()
}
));

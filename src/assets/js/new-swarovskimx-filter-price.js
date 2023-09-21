/*

Name: RangePrice
Developer: Andrey F. Clemente
Company: Synapcom

*/
$(document).ready(function () {
  newSwarovskiMain.deleteDiscount();
});

$(document).ready(function () {
  if ($.fn.ADMAKEadvancedFilter) {
    $(document).ADMAKEadvancedFilter({
      tipoFiltros: {},
    });
  }
});

//Valida se a pÃƒÂ¡gina pode ou nÃƒÂ£o receber o filtro
setTimeout(function () {
  if (
    $(".filtro-faixadepreço").length > 0 ||
    $(".filtro-rango-de-precios").length > 0
  ) {
    //funÃƒÂ§ÃƒÂ£o enviar cookie
    function setCookie(name, value, duration) {
      var cookie =
        name +
        "=" +
        escape(value) +
        (duration ? "; duration=" + duration.toGMTString() : "");
      document.cookie = cookie;
    }
    //funÃƒÂ§ÃƒÂ£o coleta cookie
    function getCookie(name) {
      var cookies = document.cookie;
      var prefix = name + "=";
      var begin = cookies.indexOf("; " + prefix);

      if (begin == -1) {
        begin = cookies.indexOf(prefix);
        if (begin != 0) {
          return null;
        }
      } else {
        begin += 2;
      }
      var end = cookies.indexOf(";", begin);
      if (end == -1) {
        end = cookies.length;
      }
      return unescape(cookies.substring(begin + prefix.length, end));
    }
    //funÃƒÂ§ÃƒÂ£o deleta cookie
    function deleteCookie(name) {
      if (getCookie(name)) {
        document.cookie = name + "=" + "; expires=Thu, 01-Jan-70 00:00:01 GMT";
      }
    }
    //funÃƒÂ§ÃƒÂ£o coleta preço
    function getPrice() {
      //verifica se a pagina tem faixa de preço
      if (
        $(".filtro-faixadepreço li").length == 0 ||
        $(".filtro-rango-de-precios").length == 0
      ) {
        //coleta o valor do cookie
        var valorInicial = getCookie("valorInicial");
        var valorFinal = getCookie("valorFinal");
      } else {
        var valorInicial = "1.000";
        var valorFinal = "100.000";
        //coleta o title da lista de preços inicial e final. CADASTRO DEVE SER REALIZADO COM O NOME DESTA FORMA: 10,00 - 50,00
        // valorInicial = $('.filtro-faixadepreço li').first().find('a').attr('title');
        // valorInicial = valorInicial.replace(/ -.*/,'')
        // valorFinal = $('.filtro-faixadepreço li').first().find('a').attr('title')
        // valorFinal = valorFinal.replace(/.*- /,'')

        //adiciona os preços no cookie para utilizar quando a pagina tiver filtro ativo
        setCookie("valorInicial", valorInicial, null);
        setCookie("valorFinal", valorFinal, null);
      }
    }

    $(document).ready(function () {
      //Formata casas decimais
      var moneyFormat = wNumb({
        mark: ".",
        decimals: "3",
      });

      //Adiciona o controle personalizado.
      var filterCode = $(
        '<div class="powerRange">\
			<div id="slider"></div>\
				<div class="rangePrice">\
				<span class="example-val" id="lower-value"></span>\
				<span class="example-val" id="upper-value"></span>\
			</div>\
		<a href="#" class="button-filtrar">Filtrar Precio</a>\
		</div>'
      );

      filterCode.insertBefore(".filtro-faixadepreço .opcoes ul");
      filterCode.insertBefore(".filtro-rango-de-precios .opcoes ul");
      //faz a verificaÃƒÂ§ÃƒÂ£o e consulta se tem preço cadastrado ou nÃƒÂ£o
      getPrice();

      //adiciona o valor na faixa de preço
      $("#lower-value").html(getCookie("valorInicial"));
      $("#upper-value").html(getCookie("valorFinal"));

      //cria o range com o plugin nouslider.js
      var slider = document.getElementById("slider");
      noUiSlider.create(slider, {
        start: [1, 1000],
        connect: true,
        behaviour: "drag",
        range: {
          //define valor inicial e final e a quantidade de cada passo
          min: [1, 10], // do valor inicial atÃƒÂ© R$99,00 - steps de R$10,00
          "10%": [99, 10], // de R$99,00 em diante - steps de R$50,00
          max: [1000],
        },
        ariaFormat: wNumb({
          decimals: 3,
        }),
        format: wNumb({
          decimals: 3,
          thousand: ".",
          suffix: " $",
        }),
      });
      //MUDA O PREÃƒâ€¡O
      var nodes = [
        document.getElementById("lower-value"), // 0
        document.getElementById("upper-value"), // 1
      ];
      slider.noUiSlider.on(
        "update",
        function (values, handle, unencoded, isTap, positions) {
          nodes[handle].innerHTML = values[handle];

          $(".noUi-handle-lower").each(function () {
            //coleta o range baixo, faz o tratamento e exibe na tela
            var data = $(this).attr("aria-valuetext");
            var textDataLow = data.toString();

            $("#lower-value").html(textDataLow);
          });
          $(".noUi-handle-upper").each(function () {
            //coleta o range alto, faz o tratamento e exibe na tela
            var data = $(this).attr("aria-valuetext");
            var textDataUp = data.toString();

            $("#upper-value").html(textDataUp);
          });
        }
      );

      //Se o filtro estiver ativo, faÃƒÂ§a o tratamento de posiÃƒÂ§ÃƒÂ£o e coleta de informaÃƒÂ§ÃƒÂ£o
      if ($(".powerRange + ul .filtro-ativo").length >= 1) {
        //coleta a URL ATUAL
        var hrefAtual = window.location.href;

        //limpa a url removendo os parÃƒÂ¢mentros
        hrefAtual = hrefAtual.replace(/\?.*/, "");
        hrefAtual = hrefAtual.split("/"); // ["https","","storename","departament","category"]
        //coleta o array de preço
        var currentPrice = hrefAtual[hrefAtual.length - 1];
        //coleta a informaÃƒÂ§ÃƒÂ£o da URL e retira o valor minimo
        var minAtivo = currentPrice;
        minAtivo = parseFloat(
          minAtivo
            .replace(/.*de-/, "")
            .replace(/-a.*/, "")
            .replace(/.{3}$/g, "")
        );
        //coleta a informaÃƒÂ§ÃƒÂ£o da URL e retira o valor mÃƒÂ¡ximo
        var maxAtivo = currentPrice;
        maxAtivo = parseFloat(
          maxAtivo.replace(/.*-/, "").replace(/.{3}$/g, "")
        );
        //trata a informaÃƒÂ§ÃƒÂ£o e exibe na tela
        currentPrice =
          "de $ " +
          moneyFormat.to(minAtivo) +
          " a $ " +
          moneyFormat.to(maxAtivo);
        //elemenro filtro ativo esta com display none no css
        $(".powerRange + ul .filtro-ativo").html(currentPrice);

        //define a posiÃƒÂ§ÃƒÂ£o do range de acordo com a URL ativa
        slider.noUiSlider.set([
          parseFloat(moneyFormat.to(minAtivo)),
          parseFloat(moneyFormat.to(maxAtivo)),
        ]);
        //converte para string e exibe nos campos "de" e "atÃƒÂ©"

        $("#lower-value").html(moneyFormat.to(minAtivo));
        $("#upper-value").html(moneyFormat.to(maxAtivo));
      }

      $(".button-filtrar").click(function () {
        //coleta os dados da tela e cria o link
        var upper = $("#upper-value").text().replace(".", "");
        var lower = $("#lower-value").text().replace(".", "");

        var textHref, arrayUrl, novoFiltro, novoHref, parametro, map;
        //trata a url e remove o trecho se jÃƒÂ¡ tiver um filtro de preço ativo

        var hrefAtual = window.location.href;

        if (hrefAtual.indexOf("priceFrom") != -1) {
          //SE POSSUIR FILTRO DE PREÃƒâ€¡O

          novoFiltro = "de-" + lower + "-a-" + upper;
          textHref = hrefAtual.replace(/de.*(?=\?)/, novoFiltro);
          //carrega o filtro novo
          novoHref = textHref;
        } else {
          //SE NÃƒÆ’O POSSUIR FILTRO DE PREÃƒâ€¡O

          //verifica se tem filtro de especificaÃƒÂ§ÃƒÂ£o
          if (hrefAtual.indexOf("specificationFilter") > 0) {
            textHref = hrefAtual.replace(/\?.*/, "");
            arrayUrl = hrefAtual.split("/");
            parametro = arrayUrl[arrayUrl.length - 1];
            parametro = "?" + parametro.replace(/.*\?/, "");
            novoFiltro = "/de-" + lower + "-a-" + upper;
            //adiciona o Parametro de preço
            novoHref = textHref + novoFiltro + parametro + ",priceFrom";
          } else {
            //limpa os paramentros da url
            textHref = hrefAtual.replace(/\?.*/, "");
            //coleta informaÃƒÂ§ÃƒÂ£o inicial do filtro de preço
            arrayUrl = textHref.split("/"); // ["https","","storename","departament","category"]

            //lÃƒÂª o array, verifica os departamentos e monta o map da URL

            /*
					a leitura comeÃƒÂ§o com 3 porque o arrayUrl funciona desta forma:
					0 = ["https"]
					1 = [""] //
					2 = ["storename"] Nome da Loja
					3 = ["departament"] O array 3 sempre vai ser o departamento
					4 = ["category"] O array 4 em diante sÃƒÂ£o as categorias
					*/

            var mapCategory = "c,",
              contCategory = 0;
            for (var i = 3; arrayUrl.length > i; i++) {
              contCategory++;
            }
            //monta filtro com informaÃƒÂ§ÃƒÂµes da url
            novoFiltro = "/de-" + lower + "-a-" + upper;
            //monta o map padrÃƒÂ£o da vtex
            map = "&map=" + mapCategory.repeat(contCategory) + "priceFrom";
            //adiciona um parametro de busca (nÃƒÂ£o ÃƒÂ© obrigatÃƒÂ³rio)
            paramentro = "?O=OrderByReleaseDateDESC";
            novoHref = textHref + novoFiltro + paramentro + map;
          }
        }
        //envia a url final
        console.log(novoHref);
        $(this).attr("href", novoHref);
      });
    });
  } else {
    console.log("nenhum preço encontrado");
  }
}, 500);

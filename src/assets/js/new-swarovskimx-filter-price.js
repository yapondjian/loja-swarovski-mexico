/*

Name: RangePrice
Developer: Andrey F. Clemente
Company: Synapcom

*/
$(document).ready(function () {
  newSwarovskiMain.deleteDiscount();
})


//Valida se a página pode ou não receber o filtro
if ($('.HideRango-de-precios').length != 0 || $('.Faixa-de-preco').length != 0) {

  $('.HideRango-de-precios').text('Precio')
  //verifica o link atual e coleta o preço mais barato e mais caro
  function verificaOrdenacao() {
    if (window.location.href.indexOf('OrderByPriceASC') > 0) {
      var menorPrecoOrdenado = $('.prateleira-categoria li').first().find('span + span').html().replace('$ ', '');
      var valorInicial = menorPrecoOrdenado
    }
    if (window.location.href.indexOf('OrderByPriceDESC') > 0) {
      var maiorPrecoOrdenado = $('.prateleira-categoria li').first().find('span + span').html().replace('$ ', '');
      var valorFinal = maiorPrecoOrdenado
    }
  }

  //função coleta preço
  function getPrice() {

    //verifica se a pagina tem faixa de preço
    if ($('.Rango.de.precios  li').length == 0) {
      //coleta o valor do cookie
      var valorInicial = localStorage.getItem('valorInicial');
      var valorFinal = localStorage.getItem('valorFinal');
    } else {
      //coleta o title da lista de preços inicial e final. CADASTRO DEVE SER REALIZADO COM O NOME DESTA FORMA: 10,00 - 50,00
      var valorInicial = $('.Rango.de.precios  li').first().find('a').attr('title');
      var valorInicial = valorInicial.replace(/ -.*/, '')
      var valorFinal = $('.Rango.de.precios  li').last().find('a').attr('title');
      var valorFinal = valorFinal.replace(/.*- /, '')

      verificaOrdenacao()

      //adiciona os preços no cookie para utilizar quando a pagina tiver filtro ativo
      localStorage.setItem('valorInicial', valorInicial)
      localStorage.setItem('valorFinal', valorFinal)
    }
  }

  $(document).ready(function () {

    if ($.fn.ADMAKEadvancedFilter) {
      $(document).ADMAKEadvancedFilter({
        tipoFiltros: {}
      });
    }
    
    //Adiciona o controle personalizado.	
    var filterCode = $(`<div class="powerRange">
      
      <div class="content-fp">
          <div id="slider"></div>
              <div class="rangePrice">
              <span class="example-val" id="lower-value"></span>
              <span class="example-val" id="upper-value"></span>
          </div>
      </div>
  <a href="#" class="button-filtrar">Filtrar Precio</a>
  </div>`)

    filterCode.appendTo('.filtro-precio .opcoes');
    filterCode.appendTo('.filtro-faixaadeapreço .opcoes');

    //faz a verificação e consulta se tem preço cadastrado ou não
    getPrice();
    if ($('.Rango.de.precios  li').length == 0) {
      //coleta o valor do cookie
      var valorInicial = localStorage.getItem('valorInicial');
      var valorFinal = localStorage.getItem('valorFinal');
    } else {
      //coleta o title da lista de preços inicial e final. CADASTRO DEVE SER REALIZADO COM O NOME DESTA FORMA: 10,00 - 50,00
      var valorInicial = $('.Rango.de.precios  li').first().find('a').attr('title');
      var valorInicial = valorInicial.replace(/ -.*/, '')
      var valorFinal = $('.Rango.de.precios  li').last().find('a').attr('title');
      var valorFinal = valorFinal.replace(/.*- /, '')

      verificaOrdenacao()

      //adiciona os preços no cookie para utilizar quando a pagina tiver filtro ativo
      localStorage.setItem('valorInicial', valorInicial)
      localStorage.setItem('valorFinal', valorFinal)
    }
    
    //adiciona o valor na faixa de preço

    $('#lower-value').html(valorInicial)
    $('#upper-value').html(valorFinal)

    var valorInicial = valorInicial.replace(/\./g,'');
    var valorFinal = valorFinal.replace(/\./g,'');

    console.log('valorInicial', valorInicial, valorFinal)
    //cria o range com o plugin nouslider.js
    
    var slider = document.getElementById('slider');
    //console.log(slider, 'slider')
    noUiSlider.create(slider, {
      start: [parseFloat(valorInicial), parseFloat(valorFinal)],
      connect: true,
      behaviour: 'drag',
      range: {
        //define valor inicial e final e a quantidade de cada passo
        'min': [parseFloat(valorInicial), 5], // do valor inicial até $99,00 - steps de $5,00
        // '50%': [ 30, 10 ], // de $99,00 em diante - steps de $50,00
        'max': [parseFloat(valorFinal)]
      }
    });
    //MUDA O PREÇO 
    var nodes = [
      document.getElementById('lower-value'), // 0
      document.getElementById('upper-value')  // 1
    ];
    slider.noUiSlider.on('update', function (values, handle, unencoded, isTap, positions) {
      nodes[handle].innerHTML = values[handle];

      $('.noUi-handle-lower').each(function () {
        //coleta o range baixo, faz o tratamento e exibe na tela
        var data = $(this).attr('aria-valuetext');
        var textDataLow = data.toString();
        textDataLow = textDataLow.replace('.00', ',00');
        $('#lower-value').html(textDataLow);
      });
      $('.noUi-handle-upper').each(function () {
        //coleta o range alto, faz o tratamento e exibe na tela
        var data = $(this).attr('aria-valuetext');
        var textDataUp = data.toString();
        textDataUp = textDataUp.replace('.00', ',99');
        $('#upper-value').html(textDataUp);
      });

    });

    //verifica se a ordenação de MAIOR PREÇO está ativa.



    //Se o filtro estiver ativo, faça o tratamento de posição e coleta de informação
    if ($('.powerRange + ul .filtro-ativo').length >= 1) {
      //coleta a URL ATUAL
      var hrefAtual = window.location.href;


      //limpa a url removendo os parâmentros
      hrefAtual = hrefAtual.replace(/\?.*/, '');
      hrefAtual = hrefAtual.split('/'); // ["https","","storename","departament","category"]
      //coleta o array de preço
      var currentPrice = 0
      for (var i = 0; i < hrefAtual.length; i++) {
        if (hrefAtual[i].indexOf('de-') >= 0 && hrefAtual[i].indexOf('-a-') >= 0) {
          currentPrice = hrefAtual[i]
        }
      }
      //coleta a informação da URL e retira o valor minimo
      minAtivo = currentPrice;
      minAtivo = parseFloat(minAtivo.replace(/.*de-/, '').replace(/-a.*/, ''));
      //coleta a informação da URL e retira o valor máximo
      maxAtivo = currentPrice;
      maxAtivo = parseFloat(maxAtivo.replace(/.*-/, ''));
      //trata a informação e exibe na tela
      currentPrice = currentPrice.replace('-', ' $').replace('-a-', ' a $');
      //elemenro filtro ativo esta com display none no css
      $('.powerRange + ul .filtro-ativo').html(currentPrice);

      //define a posição do range de acordo com a URL ativa
      slider.noUiSlider.set([minAtivo, maxAtivo]);
      //converte para string e exibe nos campos "de" e "até"
      minAtivo = minAtivo.toString() + ",00";
      maxAtivo = maxAtivo.toString() + ",99";
      $('#lower-value').html(minAtivo);
      $('#upper-value').html(maxAtivo);

      //insere o botão para limpar o filtro
      var hrefAtualParametro = window.location.href;
      hrefAtualParametro = hrefAtualParametro.split('/'); // ["https","","storename","departament","category"]
      var removedFilter = ''
      for (var i = 0; i < hrefAtualParametro.length; i++) {
        if (i >= 3) {
          if (hrefAtualParametro[i].indexOf('de-') && hrefAtualParametro[i].indexOf('-a-') && hrefAtualParametro[i] != false) {
            removedFilter += '/' + hrefAtualParametro[i]

          }
        }
      }
      $('<a href="#" class="button-todos-os-precos">Todos os preços</a>').insertAfter('.button-filtrar')

      $('body').on('click touchstart', '.button-todos-os-precos', function (e) {
        e.preventDefault();
        // console.log(removedFilter)
        window.location.href = removedFilter
      })
    }




    $('.button-filtrar').click(function () {
      //coleta os dados da tela e cria o link
      var upper = $('#upper-value').text();
      var lower = $('#lower-value').text();

      var textHref, arrayUrl, novoFiltro, novoHref, paramentro, map;
      //trata a url e remove o trecho se já tiver um filtro de preço ativo

      var hrefAtual = window.location.href;

      if (hrefAtual.indexOf('priceFrom') != -1) {
        //SE POSSUIR FILTRO DE PREÇO

        novoFiltro = 'de-' + lower + '-a-' + upper;
        textHref = hrefAtual.replace(/de.*(?=\?)/, novoFiltro);
        //carrega o filtro novo
        novoHref = textHref;

      } else {
        //SE NÃO POSSUIR FILTRO DE PREÇO

        //verifica se tem filtro de especificação
        if (hrefAtual.indexOf('specificationFilter') > 0) {
          textHref = hrefAtual.replace(/\?.*/, '');
          arrayUrl = hrefAtual.split('/');
          console.log(arrayUrl, 'array');
          var parametro = arrayUrl[arrayUrl.length - 1];
          var parametro = '?' + parametro.replace(/.*\?/, '');
          novoFiltro = '/de-' + lower + '-a-' + upper;
          //adiciona o Parametro de Preço
          novoHref = textHref + novoFiltro + parametro + ',priceFrom';

        } else {
          //limpa os paramentros da url
          textHref = hrefAtual.replace(/\?.*/, '');
          //coleta informação inicial do filtro de preço
          arrayUrl = textHref.split('/');      // ["https","","storename","departament","category"]

          //lê o array, verifica os departamentos e monta o map da URL

          /*
          a leitura começo com 3 porque o arrayUrl funciona desta forma:
          0 = ["https"]
          1 = [""] //
          2 = ["storename"] Nome da Loja
          3 = ["departament"] O array 3 sempre vai ser o departamento
          4 = ["category"] O array 4 em diante são as categorias
          */

          var mapCategory = 'c,', contCategory = 0;
          for (var i = 3; arrayUrl.length > i; i++) {
            contCategory++
          }
          //monta filtro com informações da url
          novoFiltro = '/de-' + lower + '-a-' + upper;
          //monta o map padrão da vtex
          map = '&map=' + mapCategory.repeat(contCategory) + 'priceFrom';
          //adiciona um parametro de busca (não é obrigatório)
          paramentro = '?O=OrderByReleaseDateDESC';
          novoHref = textHref + novoFiltro + paramentro + map;
        }
      }
      //envia a url final
      $(this).attr('href', novoHref);
    });
  });

} else {
  console.log('nenhum preço encontrado')
}
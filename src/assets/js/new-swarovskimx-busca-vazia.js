var $doc = $(document);
var $win = $(window);
const mockSearches = {
  searches: [
    {
      term: "aros-pequenos",
      cantidad: 5588,
    },
    {
      term: "blackfriday",
      cantidad: 3585,
    },
    {
      term: "relojes-femeninos",
      cantidad: 3506,
    },
    {
      term: "correa-de-piel",
      cantidad: 2034,
    },
    {
      term: "harry-potter",
      cantidad: 1150,
    },
    {
      term: "s-mothers-day",
      cantidad: 846,
    },
    {
      term: "Teddy",
      cantidad: 593,
    },
    {
      term: "aretes",
      cantidad: 512,
    },
    {
      term: "relojes",
      cantidad: 482,
    },
    {
      term: "Minnie",
      cantidad: 444,
    },
  ],
};

var newSwarovskiEmptySearch = {
  init: function () {
    var a = fast.getQueryString();
    $(".search-term-display span,.empty-search-container p span").append(a.ft);
  },
};

async function topSearch() {
  const api = `https://swarovski.vtexcommercestable.com.br/api/io/_v/api/intelligent-search/top_searches`;
  const response = await fetch(api);
  const data = await response.json();
  return data.searches;
}

function getTopSearchResult() {
  const searchResult = $("#searchnapcom");
  const h5 = $("<h5>").text("terms más buscados");
  const ul = $("<ol>").addClass("search-results");
  const div = $("<div>").addClass("search-result-container");

  $.each(mockSearches.searches, function (index, item) {
    const a = $("<a>").attr("href", `/${item.term}`);
    const li = $("<li>").addClass("search-result-item").text(item.term);
    a.append(li);
    ul.append(a);
  });
  $(".search-result-container").remove();
  div.append(h5, ul);
  searchResult.append(div);
}

$(".sy-header__mobile--search").on("click", getTopSearchResult);
$(".sy-header__nav--search").on("click", getTopSearchResult);
$(".search-2-input-container").on("click", getTopSearchResult);

$(document).ready(function () {
  $(".resultado-busca .swa-product-shelf ul").slick({
    dots: false,
    arrows: true,
    infinite: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
        },
      },
    ],
  });
  lazyObj.prepareTags();
});

$doc.ready(function () {
  newSwarovskiEmptySearch.init();
});

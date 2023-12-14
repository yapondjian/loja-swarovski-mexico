var $doc = $(document);
var $win = $(window);
const mockSearches = {
  searches: [
    {
      term: "Blackfriday",
      cantidad: 5588,
    },
    {
      term: "Angelic",
      cantidad: 3585,
    },
    {
      term: "Anillo",
      cantidad: 3506,
    },
    {
      term: "Skims",
      cantidad: 2034,
    },
    {
      term: "Holiday",
      cantidad: 1150,
    },
    {
      term: "Angelics",
      cantidad: 846,
    },
    {
      term: "Anillos",
      cantidad: 593,
    },
    {
      term: "Collar",
      cantidad: 512,
    },
    {
      term: "Anillo de compromiso",
      cantidad: 482,
    },
    {
      term: "Hombre",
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

$doc.ready(function () {
  newSwarovskiEmptySearch.init();
});

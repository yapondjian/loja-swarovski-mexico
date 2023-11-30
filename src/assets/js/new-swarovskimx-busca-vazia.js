var $doc = $(document);
var $win = $(window);
const mockSearches = {
  searches: [
    {
      term: "cristal",
      count: 5588,
    },
    {
      term: "pulseira",
      count: 3585,
    },
    {
      term: "cordão",
      count: 3506,
    },
    {
      term: "bracelete",
      count: 2034,
    },
    {
      term: "natal",
      count: 1150,
    },
    {
      term: "colar",
      count: 846,
    },
    {
      term: "brinco",
      count: 593,
    },
    {
      term: "relógio",
      count: 512,
    },
    {
      term: "black friday",
      count: 482,
    },
    {
      term: "cristais",
      count: 444,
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
  const api = `https://swarovskimexico.vtexcommercestable.com.br/api/io/_v/api/intelligent-search/top_searches`;
  const response = await fetch(api);
  const data = await response.json();
  return data.searches;
}

function getTopSearchResult() {
  const searchResult = $("#searchnapcom");
  const h5 = $("<h5>").text("Términos más buscados");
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

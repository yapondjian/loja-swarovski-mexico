function insertTagOnProduct(){
    let shelfContainter = document.querySelectorAll(".home-prateleira")
    let MaisVendidosList;
    let ItemClicado;
    shelfContainter.forEach((item)=>{
        if(item.children[0].innerText == "Más vendidos"){
            MaisVendidosList = item.children[1].children[0].children[1].children[1].children[0].childNodes
        }
    })
    MaisVendidosList.forEach((item, index) =>{
        item.setAttribute("name-box", "vitrine-mais-vendidos")
    })
}
window.addEventListener("load", (event) => {
    insertTagOnProduct()
});


function insertTagOnProduct(){

    // ERRRO NO BUILD
    // SAIDA
    // "Mais vendidos" == r.children[0].innerText ? e = r.children[1].children[0].children[1].children[1].children[0].childNodes : console.log("nao tem")
    // TROCAR PARA
    // r.children[0].innerText == "Mais vendidos" ? e = r.children[1].children[0].children[1].children[1].children[0].childNodes : console.log("nao tem")
  
    let shelfContainter = document.querySelectorAll(".home-prateleira")
    // let shelfTitulo = shelfContainter.children[0]
    // let shelfList = shelfContainter.children[1].children[0].children[1].children[1].children[0].childNodes
    
    
    let MaisVendidosList;
    let ItemClicado;
    
    
    shelfContainter.forEach((item)=>{
        if(item.children[0].innerText == "Más vendidos"){
            MaisVendidosList = item.children[1].children[0].children[1].children[1].children[0].childNodes
        }else{
            console.log("nao tem")
        }
    
    })
    
    MaisVendidosList.forEach((item, index) =>{
        item.addEventListener("click", function(){
            item.setAttribute("name-box", "vitrine-mais-vendidos")
            // alert(index)
        })
    })
}




window.addEventListener("load", (event) => {
    console.log("ok")
    insertTagOnProduct()
    // alert("carregou")
});


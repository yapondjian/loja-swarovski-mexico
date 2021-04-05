var element = `
<div class="produto-container--info--color-selection-box">
    <div> 
        <div v-show="disponibilidade" class="title-selection"><p>Disponible en más de {{disponibilidade}} {{ disponibilidade > 1 ? 'colores' : 'color' }}</p></div>
        <div style="display: none;" class="produto-container--info--color-selection-box-item">
            <div v-for="item in prodSimilar">
                <p>
                    <a :href="item.link">
                        <img :src="item.image" :alt="item.name" :title="item.name" />
                    </a>
                </p>
                <p>
                    <a :href="item.link">
                        {{item.name}}
                    </a>
                </p>
            </div>
        </div>
    </div>
</div>
`;

Vue.component('similars--components', {

    template: element,
    data() {
        return {
            "prodSimilar": [],
            "disponibilidade" : 0
        }
    },
    created(){
        this.getSimilars();
    },
    methods: {
        getIdProd: function() {

            var idProd = skuJson_0.productId;

            return idProd;

        },
        getSimilars: function () {

            var _this = this;

            $.ajax({
                url: "/api/catalog_system/pub/products/crossselling/similars/" + _this.getIdProd(),
                type: 'GET',
                async: false,
                dataType: 'json',
                headers: {
                    "accept": "application/json",
                    "Content-Type": "application/json"
                    
                },
                success:(data) => {
                    
                   for (var i = 0; i < data.length; i++) {

                        _this.prodSimilar.push({
                            "link": data[i].link,
                            "name": data[i].productName,
                            "image": data[i].items[0].images[0].imageUrl
                        });
                        _this.disponibilidade = data.length;
                    }
                },
                error:(error) => {
                    console.error(error)
                }
            });

        }
    }
   
});



// create a root instance
var App = new Vue({
    el: '#component--similar'
});
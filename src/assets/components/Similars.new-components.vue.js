var element = `
<div v-show="disponibilidade" class="produto-container--info--color-selection-box">
    <div class="produto-container--info--size-selection">
        <div class="produto-container--info--size-selection-links">
            <p class="only-desk">Color</p>
            <span class="only-desk" v-show="disponibilidade">{{disponibilidade}} {{ disponibilidade > 1 ? 'colores' : 'color' }}</span>
            <span class="only-mobile" v-show="disponibilidade">
                Disponible en más {{disponibilidade}} {{ disponibilidade > 1 ? 'colores' : 'color' }}
            </span>
        </div>

        <div class="produto-container--info--size-selection-cor">
            <div class="sku-selector-container sku-selector-container-0">
                <div class="produto-selector__list">
                    <a v-bind:class="item.link === window.location.href ? 'active' : '' " class="produto-selector__item" :data="item.productId" :href="item.link" v-for="item in prodSimilar">
                        <img :src="item.image" :alt="item.name" :title="item.name" width="69" />
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
`;

Vue.component('similars--new-components', {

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
                    const seen = new Set();
                    const filteredArr = data.filter(el => {
                        const duplicate = seen.has(el.productId);
                        seen.add(el.productId);
                        return !duplicate;
                    });

                    for (var i = 0; i < filteredArr.length; i++) {

                        _this.prodSimilar.push({
                            "link": filteredArr[i].link,
                            "name": filteredArr[i].productName,
                            "image": filteredArr[i].items[0].images[0].imageUrl
                        });
                        _this.disponibilidade = filteredArr.length;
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
    el: '#component--new-similar'
});
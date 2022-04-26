"use strict";
var $doc = $(document),
    $win = $(window),
    newSwarovskiSchema = {
        init: function () {
            var t = $("body");
            t.hasClass("home") && this.schemaHome(), t.hasClass("categoria") && this.schemaCategory(), t.hasClass("produto") && this.schemaPdp()
        },
        schemaHome: function () {
            var t = document.createElement("script");
            t.type = "application/ld+json", t.text = JSON.stringify({
                "@context": "https://schema.org/",
                "@type": "Organization",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Vila Guilherme, São Pualo - SP, Brazil",
                    postalCode: "02052000",
                    streetAddress: "R DOZE DE SETEMBRO, 1119"
                },
                email: "",
                image: "https://swarovski.vteximg.com.br/arquivos/swa-brandlogo-icon.png",
                member: [{
                    "@type": "Organization"
                }],
                name: "SWAROVSKI CRYSTAL COMPONENTS LTDA",
                telephone: "(11) 4637–3934"
            }, {
                "@context": "https://schema.org/",
                "@type": "BreadcrumbList",
                itemListElement: [{
                    "@type": "ListItem",
                    position: 1,
                    item: {
                        "@id": window.location.origin,
                        name: "Home"
                    }
                }]
            }, {
                "@context": "https://schema.org",
                "@type": "WebSite",
                url: "https://www.swarovski.com.br/"
            }), document.querySelector("head").appendChild(t)
        },
        schemaCategory: function () {
            var t = vtxctx.departmentName,
                e = vtxctx.categoryName,
                i = window.location.pathname.split("/"),
                o = document.createElement("script");
            o.type = "application/ld+json", o.text = JSON.stringify({
                "@context": "https://schema.org/",
                "@type": "Organization",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Vila Guilherme, São Pualo - SP, Brazil",
                    postalCode: "02052000",
                    streetAddress: "R DOZE DE SETEMBRO, 1119"
                },
                email: "",
                image: "https://swarovski.vteximg.com.br/arquivos/swa-brandlogo-icon.png",
                member: [{
                    "@type": "Organization"
                }],
                name: "SWAROVSKI CRYSTAL COMPONENTS LTDA",
                telephone: "(11) 4637–3934"
            }, {
                "@context": "https://schema.org/",
                "@type": "BreadcrumbList",
                itemListElement: [{
                    "@type": "ListItem",
                    position: 1,
                    item: {
                        "@id": window.location.origin,
                        name: "Home"
                    }
                }, {
                    "@type": "ListItem",
                    position: 2,
                    item: {
                        "@id": window.location.origin + "/" + i[1],
                        name: t
                    }
                }, {
                    "@type": "ListItem",
                    position: 3,
                    item: {
                        "@id": window.location.href,
                        name: e
                    }
                }]
            }, {
                "@context": "https://schema.org",
                "@type": "WebSite",
                url: "https://www.swarovski.com.br/"
            }), document.querySelector("head").appendChild(o)
        },
        schemaPdp: function () {
            var t, e, i, o, a, s, r, n = document.createElement("script");
            $.ajax({
                url: "/api/catalog_system/pub/products/search/?fq=productId:" + skuJson_0.productId
            }).then((function (m) {
                t = m[0].productName, e = m[0].items[0].images[0].imageUrl, i = m[0].link, m[0].items[0].sellers[0].commertialOffer.AvailableQuantity, s = $(".productDescription").text(), (a = m[0].items[0].sellers[0].commertialOffer.PriceValidUntil) && (a = a.split(":").slice("0", "1").toString()), m[0].items.forEach((function (t, e) {
                    (r = t.sellers[0].commertialOffer.PriceWithoutDiscount) > 0 && (o = r)
                })), n.type = "application/ld+json", n.text = JSON.stringify({
                    "@context": "https://schema.org/",
                    "@type": "Organization",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Vila Guilherme, São Pualo - SP, Brazil",
                        postalCode: "02052000",
                        streetAddress: "R DOZE DE SETEMBRO, 1119"
                    },
                    email: "",
                    image: "https://swarovski.vteximg.com.br/arquivos/swa-brandlogo-icon.png",
                    member: [{
                        "@type": "Organization"
                    }],
                    name: "SWAROVSKI CRYSTAL COMPONENTS LTDA",
                    telephone: "(11) 4637–3934"
                }, {
                    "@context": "http://schema.org",
                    "@type": "Product",
                    aggregateRating: {
                        "@type": "AggregateRating",
                        ratingValue: "5",
                        reviewCount: "1"
                    },
                    description: s,
                    name: t,
                    image: e,
                    brand: "Swarovski",
                    itemCondition: "http://schema.org/NewCondition",
                    offers: {
                        "@type": "Offer",
                        url: i,
                        availability: "https://schema.org/InStock",
                        price: o,
                        priceValidUntil: a,
                        priceCurrency: "BRL",
                        itemCondition: "http://schema.org/NewCondition"
                    }
                }, {
                    "@context": "https://schema.org/",
                    image: "https://www.swarovski.com.br/arquivos/swa-brandlogo-icon.png",
                    "@type": "BreadcrumbList",
                    itemListElement: [{
                        "@type": "ListItem",
                        position: 1,
                        item: {
                            "@id": window.location.origin,
                            name: "Home"
                        }
                    }, {
                        "@type": "ListItem",
                        position: 2,
                        item: {
                            "@id": window.location.href,
                            name: t
                        }
                    }]
                }, {
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    url: "https://www.swarovski.com.br/"
                }), document.querySelector("head").appendChild(n)
            }))
        }
    };
$doc.ready((function () {
    setTimeout((function () {
        newSwarovskiSchema.init()
    }), 750)
}));
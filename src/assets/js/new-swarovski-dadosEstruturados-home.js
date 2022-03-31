$(document).ready(function(){
  let el = document.createElement('script');
    el.type = 'application/ld+json';
    el.text = JSON.stringify({
      "@context": "https://schema.org/",
      "@type": "Organization",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Vila Guilherme, São Pualo - SP, Brazil",
        "postalCode": "02052000",
        "streetAddress": "R DOZE DE SETEMBRO, 1119"
      },
      "email": "",
      "member": [{
          "@type": "Organization"
        },
        {
          "@type": "Organization"
        }
      ],
      "name": "SWAROVSKI CRYSTAL COMPONENTS LTDA",
      "telephone": "(11) 4637–3934"
    });
  
    document.querySelector('head').appendChild(el);
    console.log("teste")
  });
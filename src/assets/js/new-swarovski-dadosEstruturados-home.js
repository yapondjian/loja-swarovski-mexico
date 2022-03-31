$(document).ready(function(){
  let el = document.createElement('script');
    el.type = 'application/ld+json';
    el.text = JSON.stringify({
      "@context": "https://schema.org/",
      "@type": "Organization",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "",
        "postalCode": "",
        "streetAddress": ""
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
      "telephone": "52 55 8438-1802"
    });
  
    document.querySelector('head').appendChild(el);
    console.log("teste")
  });
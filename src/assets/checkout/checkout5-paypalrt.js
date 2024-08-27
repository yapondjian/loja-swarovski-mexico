//VARIABLES DE CONFIGURACION
var paypal_rt_paymentname = "PayPal";
var paypal_sdk_clientID = "AcaKIzOwnWKq__oWmZZ_hzvoWllocWFEfmgYA2LsU0tGDG6HaAgMoKGnhdupdYDaSsy6SPLf9J0Z_Rr_";
//[ALERT][IMPORTANT] !!!!! please put: SANDBOX or PRODUCTION in PAYPAL_MODE constant
const PAYPAL_MODE = "PRODUCTION";


var paypalscript = document.createElement("script");
paypalscript.type = "text/javascript";
paypalscript.src =
  "https://www.paypal.com/sdk/js?client-id=" +
  paypal_sdk_clientID +
  "&vault=true&locale=es_MX&commit=false";
document.body.appendChild(paypalscript);

let current_lenguage, terminosRT;
let noRTCardsFlag = false;

var PayPalRTBody;

const stylerange = document.createRange();
const stylefrag = stylerange.createContextualFragment(` 
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter&display=swap');

        #paypal-button-container{
        max-width: 150px;
        margin: auto;
        height: 30px;
        }

        .paypal-email{
        display: inline-block;
        }

        .not-logged-text{
        text-align:center;
        font-family: 'Inter', sans-serif;
        font-size: 16px;
        margin: auto;
        color: black;
        }

        .paypal-email-text{
        font-family: 'Inter', sans-serif;
        font-size: 14px !important;
        margin-left: 10px;
        color: black;
        }

        .no-show {
        display: none !important;
        }

        #loader {
        z-index: 1;
        margin: auto;
        width: 20px;
        height: 20px;
        border: 8px solid #f3f3f3;
        border-radius: 50%;
        border-top: 8px solid #253B80;
        -webkit-animation: spin 2s linear infinite;
        animation: spin 2s linear infinite;
        }

        #loader-button {
        z-index: 1;
        margin: auto;
        width: 20px;
        height: 20px;
        border: 8px solid #f3f3f3;
        border-radius: 50%;
        border-top: 8px solid #253B80;
        -webkit-animation: spin 2s linear infinite;
        animation: spin 2s linear infinite;
        }

        @-webkit-keyframes spin {
        0% { -webkit-transform: rotate(0deg); }
        100% { -webkit-transform: rotate(360deg); }
        }

        @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
        }

        .animate-bottom {
        position: relative;
        -webkit-animation-name: animatebottom;
        -webkit-animation-duration: .5s;
        animation-name: animatebottom;
        animation-duration: .5s
        }

        @-webkit-keyframes animatebottom {
        from { bottom:-100px; opacity:0 } 
        to { bottom:0px; opacity:1 }
        }

        @keyframes animatebottom { 
        from{ bottom:-100px; opacity:0 } 
        to{ bottom:0; opacity:1 }
        }

        .agreement-button{
        border: none;
        border-radius: 4px;
        font-size: 16px;
        font-weight: 700;
        padding: 2px 15px 2px 15px;
        height: 35px;
        color: #3b7bbf;
        background-color: #FFCC00;
        }

        .login-button{
        border: none;
        font-family: 'Inter', sans-serif;
        border-radius: 4px;
        font-size: 14px;
        font-weight: 700;
        padding: 2px 15px 2px 15px;
        height: 35px;
        color: #ffff;
        background-color: #0075FF;
        width: 150px;
        margin: auto;
        margin-top: 25px;
        }

        .no-contract-text{
        text-align: center;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        margin: auto;
        color: black !important;
        }

        .no-contract-text-button{
        text-align: center;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        margin: auto;
        margin-top: 30px;
        color: black !important;
        max-width: 220px;
        }

        .no-contract-text-button-main{
        text-align: left;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        margin: auto;
        margin-bottom: 20px;
        max-width: 240px;
        color: black;
        }


        #msi-select{
        margin-bottom:15px;
        }

        .msi-text{
        font-family: 'Inter', sans-serif;
        font-size: 12px;
        color: #888888;
        }

        #block-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
      }

      #block-button.custom-paypal-rt {
          background-color: #eee !important;
          background: #eee !important;
          padding: 0.5rem !important;
          border: none;
          border-radius: 5rem !important;
          text-align: center !important;
          cursor: pointer; 
          margin: auto;
          font-family: 'Inter', sans-serif !important;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
      }
      
      #block-button.custom-paypal-rt::after{
          content: url("data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8' standalone='no'%3F%3E%3Csvg width='66px' height='16px' viewBox='0 0 246 60' version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3E%3C!-- Generator: Sketch 3.6 (26304) - http://www.bohemiancoding.com/sketch --%3E%3Ctitle%3Epp_fc_hl%3C/title%3E%3Cdesc%3ECreated with Sketch.%3C/desc%3E%3Cdefs%3E%3Cpath id='path-1' d='M0.0363636364,60 L245.244848,60 L245.244848,0.497575758 L0.0363636364,0.497575758 L0.0363636364,60 L0.0363636364,60 Z'%3E%3C/path%3E%3C/defs%3E%3Cg id='Page-1' stroke='none' stroke-width='1' fill='none' fill-rule='evenodd'%3E%3Cg id='pp_fc_hl'%3E%3Cg id='pp_h_rgb'%3E%3Cpath d='M190.421818,26.4321212 C189.684848,31.2727273 185.987879,31.2727273 182.412121,31.2727273 L180.377576,31.2727273 L181.804848,22.2351515 C181.890909,21.6890909 182.361818,21.2866667 182.915152,21.2866667 L183.847879,21.2866667 C186.281212,21.2866667 188.580606,21.2866667 189.766061,22.6733333 C190.475152,23.5030303 190.689697,24.7327273 190.421818,26.4321212 L190.421818,26.4321212 Z M188.865455,13.8036364 L175.38,13.8036364 C174.458182,13.8036364 173.673333,14.4745455 173.529697,15.3854545 L168.07697,49.9630303 C167.969091,50.6448485 168.496364,51.2618182 169.187273,51.2618182 L176.106061,51.2618182 C176.751515,51.2618182 177.301212,50.7921212 177.401212,50.1545455 L178.947879,40.3521212 C179.091515,39.4412121 179.876364,38.770303 180.798182,38.770303 L185.065455,38.770303 C193.947879,38.770303 199.073939,34.4715152 200.413939,25.9521212 C201.01697,22.2260606 200.438182,19.2981818 198.693333,17.2484848 C196.775758,14.9951515 193.37697,13.8036364 188.865455,13.8036364 L188.865455,13.8036364 Z' id='Fill-1' fill='%232790C3'%3E%3C/path%3E%3Cpath d='M94.2418182,26.4321212 C93.5048485,31.2727273 89.8078788,31.2727273 86.2327273,31.2727273 L84.1981818,31.2727273 L85.6248485,22.2351515 C85.7115152,21.6890909 86.1824242,21.2866667 86.7351515,21.2866667 L87.6678788,21.2866667 C90.1018182,21.2866667 92.4012121,21.2866667 93.5860606,22.6733333 C94.2957576,23.5030303 94.510303,24.7327273 94.2418182,26.4321212 L94.2418182,26.4321212 Z M92.6860606,13.8036364 L79.2006061,13.8036364 C78.2787879,13.8036364 77.4939394,14.4745455 77.350303,15.3854545 L71.8969697,49.9630303 C71.789697,50.6448485 72.3169697,51.2618182 73.0072727,51.2618182 L79.4460606,51.2618182 C80.3678788,51.2618182 81.1533333,50.5909091 81.2969697,49.6806061 L82.7684848,40.3521212 C82.9115152,39.4412121 83.6969697,38.770303 84.6187879,38.770303 L88.8860606,38.770303 C97.7678788,38.770303 102.894545,34.4715152 104.234545,25.9521212 C104.837576,22.2260606 104.258788,19.2981818 102.513939,17.2484848 C100.595758,14.9951515 97.1969697,13.8036364 92.6860606,13.8036364 L92.6860606,13.8036364 Z' id='Fill-2' fill='%2327346A'%3E%3C/path%3E%3Cpath d='M123.992121,38.8454545 C123.368485,42.5351515 120.439394,45.0121212 116.703636,45.0121212 C114.830909,45.0121212 113.331515,44.409697 112.367879,43.2690909 C111.412727,42.1381818 111.053333,40.5272727 111.355758,38.7333333 C111.937576,35.0769697 114.913333,32.52 118.592121,32.52 C120.426061,32.52 121.914545,33.1284848 122.897576,34.2793939 C123.886667,35.4387879 124.275152,37.0606061 123.992121,38.8454545 L123.992121,38.8454545 Z M132.990909,26.2775758 L126.533939,26.2775758 C125.980606,26.2775758 125.509697,26.6793939 125.423636,27.2266667 L125.139394,29.0321212 L124.687879,28.3775758 C123.289697,26.3478788 120.173333,25.669697 117.061212,25.669697 C109.927273,25.669697 103.833333,31.0757576 102.647273,38.6581818 C102.029697,42.4406061 102.906061,46.0551515 105.050909,48.5781818 C107.021212,50.8963636 109.833333,51.8612121 113.183636,51.8612121 C118.933939,51.8612121 122.12303,48.1672727 122.12303,48.1672727 L121.834545,49.9618182 C121.726667,50.6442424 122.253939,51.2618182 122.944848,51.2618182 L128.76,51.2618182 C129.681818,51.2618182 130.466667,50.5915152 130.610303,49.6806061 L134.101212,27.5763636 C134.209091,26.8939394 133.681818,26.2775758 132.990909,26.2775758 L132.990909,26.2775758 Z' id='Fill-3' fill='%2327346A'%3E%3C/path%3E%3Cpath d='M220.171515,38.8454545 C219.547879,42.5351515 216.619394,45.0121212 212.883636,45.0121212 C211.010303,45.0121212 209.511515,44.409697 208.547273,43.2690909 C207.592121,42.1381818 207.232727,40.5272727 207.535758,38.7333333 C208.11697,35.0769697 211.092727,32.52 214.772121,32.52 C216.605455,32.52 218.094545,33.1284848 219.07697,34.2793939 C220.066061,35.4387879 220.454545,37.0606061 220.171515,38.8454545 L220.171515,38.8454545 Z M229.170303,26.2775758 L222.713333,26.2775758 C222.16,26.2775758 221.689091,26.6793939 221.60303,27.2266667 L221.318788,29.0321212 L220.867879,28.3775758 C219.469091,26.3478788 216.352727,25.669697 213.240606,25.669697 C206.107273,25.669697 200.012727,31.0757576 198.826667,38.6581818 C198.209697,42.4406061 199.086061,46.0551515 201.230303,48.5781818 C203.201212,50.8963636 206.012727,51.8612121 209.36303,51.8612121 C215.113333,51.8612121 218.302424,48.1672727 218.302424,48.1672727 L218.014545,49.9618182 C217.906061,50.6442424 218.433333,51.2618182 219.124848,51.2618182 L224.939394,51.2618182 C225.861212,51.2618182 226.646061,50.5915152 226.790303,49.6806061 L230.280606,27.5763636 C230.388485,26.8939394 229.861212,26.2775758 229.170303,26.2775758 L229.170303,26.2775758 Z' id='Fill-4' fill='%232790C3'%3E%3C/path%3E%3Cg id='Group-10'%3E%3Cmask id='mask-2' fill='white'%3E%3Cuse xlink:href='%23path-1'%3E%3C/use%3E%3C/mask%3E%3Cg id='Clip-6'%3E%3C/g%3E%3Cpath d='M167.381818,26.2775758 L160.891515,26.2775758 C160.270909,26.2775758 159.690303,26.5854545 159.341818,27.0987879 L150.389091,40.2848485 L146.594545,27.6139394 C146.357576,26.8212121 145.627879,26.2775758 144.8,26.2775758 L138.42,26.2775758 C137.649697,26.2775758 137.107273,27.0351515 137.355758,27.7642424 L144.502424,48.7412121 L137.780606,58.2260606 C137.252727,58.970303 137.785455,60 138.697576,60 L145.181818,60 C145.796364,60 146.371515,59.6987879 146.721818,59.1933333 L168.306061,28.0424242 C168.822424,27.2969697 168.289091,26.2775758 167.381818,26.2775758' id='Fill-5' fill='%2327346A' mask='url(%23mask-2)'%3E%3C/path%3E%3Cpath d='M236.781212,14.7533333 L231.246667,49.9630303 C231.139394,50.6454545 231.666667,51.2618182 232.35697,51.2618182 L237.923636,51.2618182 C238.845455,51.2618182 239.630303,50.5909091 239.773939,49.6806061 L245.230909,15.1030303 C245.338788,14.4206061 244.811515,13.8036364 244.120606,13.8036364 L237.891515,13.8036364 C237.338182,13.8036364 236.867273,14.2066667 236.781212,14.7533333' id='Fill-7' fill='%232790C3' mask='url(%23mask-2)'%3E%3C/path%3E%3Cpath d='M25.5466667,57.5484848 L27.3593939,46.0539394 L27.4763636,45.4169697 C27.5636364,44.8630303 27.8472727,44.3563636 28.2745455,43.9915152 C28.7018182,43.6266667 29.2466667,43.4254545 29.8084848,43.4254545 L31.2478788,43.4254545 C33.6472727,43.4254545 35.8515152,43.1690909 37.8,42.6636364 C39.8787879,42.1248485 41.7278788,41.2854545 43.2951515,40.1709091 C44.9569697,38.9890909 46.3527273,37.4612121 47.4442424,35.6309091 C48.5957576,33.7 49.4412121,31.3751515 49.9575758,28.7218182 C50.4139394,26.3787879 50.4993939,24.2812121 50.2127273,22.4866667 C49.9090909,20.5909091 49.1787879,18.9733333 48.0424242,17.6775758 C47.3533333,16.8927273 46.4715152,16.2127273 45.4218182,15.6563636 L45.3969697,15.6430303 L45.3963636,15.6127273 C45.7630303,13.2739394 45.7490909,11.3230303 45.3545455,9.64363636 C44.9581818,7.96060606 44.1557576,6.44606061 42.8993939,5.01454545 C40.2963636,2.04848485 35.5618182,0.544242424 28.8278788,0.544242424 L10.3339394,0.544242424 C9.71575758,0.544242424 9.11575758,0.765454545 8.64545455,1.16727273 C8.17515152,1.56909091 7.86363636,2.12727273 7.76666667,2.73818182 L0.0660606061,51.570303 C-0.00424242424,52.0157576 0.123636364,52.4684848 0.416969697,52.810303 C0.71030303,53.1539394 1.1369697,53.3509091 1.58787879,53.3509091 L13.0612121,53.3509091 L13.0509091,53.4054545 L12.2630303,58.4018182 C12.2024242,58.790303 12.3139394,59.1842424 12.5690909,59.4824242 C12.8242424,59.7812121 13.1957576,59.9533333 13.5884848,59.9533333 L23.2115152,59.9533333 C23.7515152,59.9533333 24.2745455,59.76 24.6848485,59.4090909 C25.0951515,59.0581818 25.3678788,58.5715152 25.4521212,58.0387879 L25.5466667,57.5484848' id='Fill-8' fill='%2327346A' mask='url(%23mask-2)'%3E%3C/path%3E%3Cpath d='M18.9539394,15.6763636 C19.0757576,14.9024242 19.5721212,14.2690909 20.2406061,13.9484848 C20.5448485,13.8030303 20.8842424,13.7218182 21.24,13.7218182 L35.7363636,13.7218182 C37.4539394,13.7218182 39.0551515,13.8345455 40.5193939,14.070303 C40.9375758,14.1375758 41.3442424,14.2151515 41.74,14.3030303 C42.1357576,14.3909091 42.5193939,14.4884848 42.8909091,14.5975758 C43.0769697,14.6515152 43.2593939,14.7084848 43.4393939,14.7684848 C44.1581818,15.0072727 44.8272727,15.2884848 45.4430303,15.6145455 C46.1690909,10.9860606 45.4381818,7.83636364 42.9345455,4.98363636 C40.1781818,1.8430303 35.1987879,0.497575758 28.8278788,0.497575758 L10.3339394,0.497575758 C9.03212121,0.497575758 7.92363636,1.44484848 7.72060606,2.73090909 L0.02,51.5630303 C-0.132121212,52.5266667 0.612727273,53.3975758 1.58787879,53.3975758 L13.0048485,53.3975758 L18.9539394,15.6763636' id='Fill-9' fill='%2327346A' mask='url(%23mask-2)'%3E%3C/path%3E%3C/g%3E%3Cpath d='M45.4430303,15.6145455 L45.4430303,15.6145455 C45.3878788,15.9678788 45.3266667,16.3272727 45.2539394,16.6975758 C42.8157576,29.2193939 34.4715152,33.5484848 23.8145455,33.5484848 L18.3878788,33.5484848 C17.0860606,33.5484848 15.9866667,34.4963636 15.7836364,35.7824242 L12.2169697,58.3951515 C12.0842424,59.2375758 12.7357576,60 13.5884848,60 L23.2121212,60 C24.3509091,60 25.3206061,59.1715152 25.4981818,58.0460606 L25.5927273,57.5569697 L27.4054545,46.0612121 L27.5224242,45.4260606 C27.7,44.3006061 28.669697,43.4721212 29.8084848,43.4721212 L31.2478788,43.4721212 C40.5709091,43.4721212 47.8709091,39.6842424 50.0042424,28.730303 C50.8951515,24.1533333 50.4345455,20.3327273 48.0775758,17.6466667 C47.3648485,16.8345455 46.4775758,16.1624242 45.4430303,15.6145455' id='Fill-11' fill='%232790C3'%3E%3C/path%3E%3Cpath d='M42.8909091,14.5975758 C42.5193939,14.4884848 42.1357576,14.3909091 41.74,14.3030303 C41.3442424,14.2151515 40.9375758,14.1375758 40.5193939,14.070303 C39.0551515,13.8345455 37.4539394,13.7218182 35.7363636,13.7218182 L21.24,13.7218182 C20.8842424,13.7218182 20.5448485,13.8030303 20.2406061,13.9484848 C19.5721212,14.2690909 19.0757576,14.9024242 18.9539394,15.6763636 L15.8727273,35.2121212 L15.7836364,35.7824242 C15.9866667,34.4963636 17.0860606,33.5484848 18.3878788,33.5484848 L23.8145455,33.5484848 C34.4715152,33.5484848 42.8157576,29.2193939 45.2539394,16.6975758 C45.3266667,16.3272727 45.3878788,15.9678788 45.4430303,15.6145455 C44.8272727,15.2884848 44.1581818,15.0072727 43.4393939,14.7684848 C43.2593939,14.7084848 43.0769697,14.6515152 42.8909091,14.5975758' id='Fill-12' fill='%231F264F'%3E%3C/path%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      }
      
      #block-button.custom-paypal-rt .icon-lock{
          display: none;
      }
      
      #block-button.custom-paypal-rt span[data-i18n="paymentData.confirm"]{
          text-indent: -9999px;
          line-height: 0; /* Collapse the original line */
          margin-left: 0 !important;
          display: block;
          color: black;
      }
      
      #block-button.custom-paypal-rt span[data-i18n="paymentData.confirm"]::after{
          content: "Pagar con";
          display: block;
          line-height: 1.5;
          text-indent: 0;
          font-weight: normal !important;
      }
              
      #payment-data-submit.custom-paypal-rt{
          background-color: #ffc43a !important;
          background: #ffc43a !important;
          padding: 0.5rem !important;
          border: none;
          border-radius: 5rem !important;
          text-align: center !important;
          cursor: pointer; 
          margin: auto;
          font-family: 'Inter', sans-serif !important;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
      }
      
      #payment-data-submit.custom-paypal-rt::after{
          content: url("data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8' standalone='no'%3F%3E%3Csvg width='66px' height='16px' viewBox='0 0 246 60' version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3E%3C!-- Generator: Sketch 3.6 (26304) - http://www.bohemiancoding.com/sketch --%3E%3Ctitle%3Epp_fc_hl%3C/title%3E%3Cdesc%3ECreated with Sketch.%3C/desc%3E%3Cdefs%3E%3Cpath id='path-1' d='M0.0363636364,60 L245.244848,60 L245.244848,0.497575758 L0.0363636364,0.497575758 L0.0363636364,60 L0.0363636364,60 Z'%3E%3C/path%3E%3C/defs%3E%3Cg id='Page-1' stroke='none' stroke-width='1' fill='none' fill-rule='evenodd'%3E%3Cg id='pp_fc_hl'%3E%3Cg id='pp_h_rgb'%3E%3Cpath d='M190.421818,26.4321212 C189.684848,31.2727273 185.987879,31.2727273 182.412121,31.2727273 L180.377576,31.2727273 L181.804848,22.2351515 C181.890909,21.6890909 182.361818,21.2866667 182.915152,21.2866667 L183.847879,21.2866667 C186.281212,21.2866667 188.580606,21.2866667 189.766061,22.6733333 C190.475152,23.5030303 190.689697,24.7327273 190.421818,26.4321212 L190.421818,26.4321212 Z M188.865455,13.8036364 L175.38,13.8036364 C174.458182,13.8036364 173.673333,14.4745455 173.529697,15.3854545 L168.07697,49.9630303 C167.969091,50.6448485 168.496364,51.2618182 169.187273,51.2618182 L176.106061,51.2618182 C176.751515,51.2618182 177.301212,50.7921212 177.401212,50.1545455 L178.947879,40.3521212 C179.091515,39.4412121 179.876364,38.770303 180.798182,38.770303 L185.065455,38.770303 C193.947879,38.770303 199.073939,34.4715152 200.413939,25.9521212 C201.01697,22.2260606 200.438182,19.2981818 198.693333,17.2484848 C196.775758,14.9951515 193.37697,13.8036364 188.865455,13.8036364 L188.865455,13.8036364 Z' id='Fill-1' fill='%232790C3'%3E%3C/path%3E%3Cpath d='M94.2418182,26.4321212 C93.5048485,31.2727273 89.8078788,31.2727273 86.2327273,31.2727273 L84.1981818,31.2727273 L85.6248485,22.2351515 C85.7115152,21.6890909 86.1824242,21.2866667 86.7351515,21.2866667 L87.6678788,21.2866667 C90.1018182,21.2866667 92.4012121,21.2866667 93.5860606,22.6733333 C94.2957576,23.5030303 94.510303,24.7327273 94.2418182,26.4321212 L94.2418182,26.4321212 Z M92.6860606,13.8036364 L79.2006061,13.8036364 C78.2787879,13.8036364 77.4939394,14.4745455 77.350303,15.3854545 L71.8969697,49.9630303 C71.789697,50.6448485 72.3169697,51.2618182 73.0072727,51.2618182 L79.4460606,51.2618182 C80.3678788,51.2618182 81.1533333,50.5909091 81.2969697,49.6806061 L82.7684848,40.3521212 C82.9115152,39.4412121 83.6969697,38.770303 84.6187879,38.770303 L88.8860606,38.770303 C97.7678788,38.770303 102.894545,34.4715152 104.234545,25.9521212 C104.837576,22.2260606 104.258788,19.2981818 102.513939,17.2484848 C100.595758,14.9951515 97.1969697,13.8036364 92.6860606,13.8036364 L92.6860606,13.8036364 Z' id='Fill-2' fill='%2327346A'%3E%3C/path%3E%3Cpath d='M123.992121,38.8454545 C123.368485,42.5351515 120.439394,45.0121212 116.703636,45.0121212 C114.830909,45.0121212 113.331515,44.409697 112.367879,43.2690909 C111.412727,42.1381818 111.053333,40.5272727 111.355758,38.7333333 C111.937576,35.0769697 114.913333,32.52 118.592121,32.52 C120.426061,32.52 121.914545,33.1284848 122.897576,34.2793939 C123.886667,35.4387879 124.275152,37.0606061 123.992121,38.8454545 L123.992121,38.8454545 Z M132.990909,26.2775758 L126.533939,26.2775758 C125.980606,26.2775758 125.509697,26.6793939 125.423636,27.2266667 L125.139394,29.0321212 L124.687879,28.3775758 C123.289697,26.3478788 120.173333,25.669697 117.061212,25.669697 C109.927273,25.669697 103.833333,31.0757576 102.647273,38.6581818 C102.029697,42.4406061 102.906061,46.0551515 105.050909,48.5781818 C107.021212,50.8963636 109.833333,51.8612121 113.183636,51.8612121 C118.933939,51.8612121 122.12303,48.1672727 122.12303,48.1672727 L121.834545,49.9618182 C121.726667,50.6442424 122.253939,51.2618182 122.944848,51.2618182 L128.76,51.2618182 C129.681818,51.2618182 130.466667,50.5915152 130.610303,49.6806061 L134.101212,27.5763636 C134.209091,26.8939394 133.681818,26.2775758 132.990909,26.2775758 L132.990909,26.2775758 Z' id='Fill-3' fill='%2327346A'%3E%3C/path%3E%3Cpath d='M220.171515,38.8454545 C219.547879,42.5351515 216.619394,45.0121212 212.883636,45.0121212 C211.010303,45.0121212 209.511515,44.409697 208.547273,43.2690909 C207.592121,42.1381818 207.232727,40.5272727 207.535758,38.7333333 C208.11697,35.0769697 211.092727,32.52 214.772121,32.52 C216.605455,32.52 218.094545,33.1284848 219.07697,34.2793939 C220.066061,35.4387879 220.454545,37.0606061 220.171515,38.8454545 L220.171515,38.8454545 Z M229.170303,26.2775758 L222.713333,26.2775758 C222.16,26.2775758 221.689091,26.6793939 221.60303,27.2266667 L221.318788,29.0321212 L220.867879,28.3775758 C219.469091,26.3478788 216.352727,25.669697 213.240606,25.669697 C206.107273,25.669697 200.012727,31.0757576 198.826667,38.6581818 C198.209697,42.4406061 199.086061,46.0551515 201.230303,48.5781818 C203.201212,50.8963636 206.012727,51.8612121 209.36303,51.8612121 C215.113333,51.8612121 218.302424,48.1672727 218.302424,48.1672727 L218.014545,49.9618182 C217.906061,50.6442424 218.433333,51.2618182 219.124848,51.2618182 L224.939394,51.2618182 C225.861212,51.2618182 226.646061,50.5915152 226.790303,49.6806061 L230.280606,27.5763636 C230.388485,26.8939394 229.861212,26.2775758 229.170303,26.2775758 L229.170303,26.2775758 Z' id='Fill-4' fill='%232790C3'%3E%3C/path%3E%3Cg id='Group-10'%3E%3Cmask id='mask-2' fill='white'%3E%3Cuse xlink:href='%23path-1'%3E%3C/use%3E%3C/mask%3E%3Cg id='Clip-6'%3E%3C/g%3E%3Cpath d='M167.381818,26.2775758 L160.891515,26.2775758 C160.270909,26.2775758 159.690303,26.5854545 159.341818,27.0987879 L150.389091,40.2848485 L146.594545,27.6139394 C146.357576,26.8212121 145.627879,26.2775758 144.8,26.2775758 L138.42,26.2775758 C137.649697,26.2775758 137.107273,27.0351515 137.355758,27.7642424 L144.502424,48.7412121 L137.780606,58.2260606 C137.252727,58.970303 137.785455,60 138.697576,60 L145.181818,60 C145.796364,60 146.371515,59.6987879 146.721818,59.1933333 L168.306061,28.0424242 C168.822424,27.2969697 168.289091,26.2775758 167.381818,26.2775758' id='Fill-5' fill='%2327346A' mask='url(%23mask-2)'%3E%3C/path%3E%3Cpath d='M236.781212,14.7533333 L231.246667,49.9630303 C231.139394,50.6454545 231.666667,51.2618182 232.35697,51.2618182 L237.923636,51.2618182 C238.845455,51.2618182 239.630303,50.5909091 239.773939,49.6806061 L245.230909,15.1030303 C245.338788,14.4206061 244.811515,13.8036364 244.120606,13.8036364 L237.891515,13.8036364 C237.338182,13.8036364 236.867273,14.2066667 236.781212,14.7533333' id='Fill-7' fill='%232790C3' mask='url(%23mask-2)'%3E%3C/path%3E%3Cpath d='M25.5466667,57.5484848 L27.3593939,46.0539394 L27.4763636,45.4169697 C27.5636364,44.8630303 27.8472727,44.3563636 28.2745455,43.9915152 C28.7018182,43.6266667 29.2466667,43.4254545 29.8084848,43.4254545 L31.2478788,43.4254545 C33.6472727,43.4254545 35.8515152,43.1690909 37.8,42.6636364 C39.8787879,42.1248485 41.7278788,41.2854545 43.2951515,40.1709091 C44.9569697,38.9890909 46.3527273,37.4612121 47.4442424,35.6309091 C48.5957576,33.7 49.4412121,31.3751515 49.9575758,28.7218182 C50.4139394,26.3787879 50.4993939,24.2812121 50.2127273,22.4866667 C49.9090909,20.5909091 49.1787879,18.9733333 48.0424242,17.6775758 C47.3533333,16.8927273 46.4715152,16.2127273 45.4218182,15.6563636 L45.3969697,15.6430303 L45.3963636,15.6127273 C45.7630303,13.2739394 45.7490909,11.3230303 45.3545455,9.64363636 C44.9581818,7.96060606 44.1557576,6.44606061 42.8993939,5.01454545 C40.2963636,2.04848485 35.5618182,0.544242424 28.8278788,0.544242424 L10.3339394,0.544242424 C9.71575758,0.544242424 9.11575758,0.765454545 8.64545455,1.16727273 C8.17515152,1.56909091 7.86363636,2.12727273 7.76666667,2.73818182 L0.0660606061,51.570303 C-0.00424242424,52.0157576 0.123636364,52.4684848 0.416969697,52.810303 C0.71030303,53.1539394 1.1369697,53.3509091 1.58787879,53.3509091 L13.0612121,53.3509091 L13.0509091,53.4054545 L12.2630303,58.4018182 C12.2024242,58.790303 12.3139394,59.1842424 12.5690909,59.4824242 C12.8242424,59.7812121 13.1957576,59.9533333 13.5884848,59.9533333 L23.2115152,59.9533333 C23.7515152,59.9533333 24.2745455,59.76 24.6848485,59.4090909 C25.0951515,59.0581818 25.3678788,58.5715152 25.4521212,58.0387879 L25.5466667,57.5484848' id='Fill-8' fill='%2327346A' mask='url(%23mask-2)'%3E%3C/path%3E%3Cpath d='M18.9539394,15.6763636 C19.0757576,14.9024242 19.5721212,14.2690909 20.2406061,13.9484848 C20.5448485,13.8030303 20.8842424,13.7218182 21.24,13.7218182 L35.7363636,13.7218182 C37.4539394,13.7218182 39.0551515,13.8345455 40.5193939,14.070303 C40.9375758,14.1375758 41.3442424,14.2151515 41.74,14.3030303 C42.1357576,14.3909091 42.5193939,14.4884848 42.8909091,14.5975758 C43.0769697,14.6515152 43.2593939,14.7084848 43.4393939,14.7684848 C44.1581818,15.0072727 44.8272727,15.2884848 45.4430303,15.6145455 C46.1690909,10.9860606 45.4381818,7.83636364 42.9345455,4.98363636 C40.1781818,1.8430303 35.1987879,0.497575758 28.8278788,0.497575758 L10.3339394,0.497575758 C9.03212121,0.497575758 7.92363636,1.44484848 7.72060606,2.73090909 L0.02,51.5630303 C-0.132121212,52.5266667 0.612727273,53.3975758 1.58787879,53.3975758 L13.0048485,53.3975758 L18.9539394,15.6763636' id='Fill-9' fill='%2327346A' mask='url(%23mask-2)'%3E%3C/path%3E%3C/g%3E%3Cpath d='M45.4430303,15.6145455 L45.4430303,15.6145455 C45.3878788,15.9678788 45.3266667,16.3272727 45.2539394,16.6975758 C42.8157576,29.2193939 34.4715152,33.5484848 23.8145455,33.5484848 L18.3878788,33.5484848 C17.0860606,33.5484848 15.9866667,34.4963636 15.7836364,35.7824242 L12.2169697,58.3951515 C12.0842424,59.2375758 12.7357576,60 13.5884848,60 L23.2121212,60 C24.3509091,60 25.3206061,59.1715152 25.4981818,58.0460606 L25.5927273,57.5569697 L27.4054545,46.0612121 L27.5224242,45.4260606 C27.7,44.3006061 28.669697,43.4721212 29.8084848,43.4721212 L31.2478788,43.4721212 C40.5709091,43.4721212 47.8709091,39.6842424 50.0042424,28.730303 C50.8951515,24.1533333 50.4345455,20.3327273 48.0775758,17.6466667 C47.3648485,16.8345455 46.4775758,16.1624242 45.4430303,15.6145455' id='Fill-11' fill='%232790C3'%3E%3C/path%3E%3Cpath d='M42.8909091,14.5975758 C42.5193939,14.4884848 42.1357576,14.3909091 41.74,14.3030303 C41.3442424,14.2151515 40.9375758,14.1375758 40.5193939,14.070303 C39.0551515,13.8345455 37.4539394,13.7218182 35.7363636,13.7218182 L21.24,13.7218182 C20.8842424,13.7218182 20.5448485,13.8030303 20.2406061,13.9484848 C19.5721212,14.2690909 19.0757576,14.9024242 18.9539394,15.6763636 L15.8727273,35.2121212 L15.7836364,35.7824242 C15.9866667,34.4963636 17.0860606,33.5484848 18.3878788,33.5484848 L23.8145455,33.5484848 C34.4715152,33.5484848 42.8157576,29.2193939 45.2539394,16.6975758 C45.3266667,16.3272727 45.3878788,15.9678788 45.4430303,15.6145455 C44.8272727,15.2884848 44.1581818,15.0072727 43.4393939,14.7684848 C43.2593939,14.7084848 43.0769697,14.6515152 42.8909091,14.5975758' id='Fill-12' fill='%231F264F'%3E%3C/path%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      }
      
      #payment-data-submit.custom-paypal-rt .icon-lock{
          display: none;
      }
      
      #payment-data-submit.custom-paypal-rt span[data-i18n="paymentData.confirm"]{
          text-indent: -9999px;
          line-height: 0; /* Collapse the original line */
          margin-left: 0 !important;
          display: block;
          color: black;
      }
      
      #payment-data-submit.custom-paypal-rt span[data-i18n="paymentData.confirm"]::after{
          content: "Pagar con";
          display: block;
          line-height: 1.5;
          text-indent: 0;
          font-weight: normal !important;
      }
    </style>
`);

function terminosCondicionesRT() {
  let RTInterval;
  if (terminosRT && terminosRT != "" && terminosRT != null) {
    setTimeout(() => {
      if ($("#payment-group-PayPalRTPaymentGroup").length) {
        if (
          $("#payment-group-PayPalRTPaymentGroup").hasClass(
            "payment-group-item active"
          )
        ) {
          $("#block-button").addClass("custom-paypal-rt");
          $("#payment-data-submit").addClass("custom-paypal-rt");
          $(
            '[data-bind="fadeVisible: !window.router.sac.isActive() && window.paymentData.isPaymentButtonVisible(), click: submit, disable: window.checkout.disablePaymentButton"]'
          ).addClass("custom-paypal-rt");
        } else {
          $("#block-button").removeClass("custom-paypal-rt");
          $("#payment-data-submit").removeClass("custom-paypal-rt");
          $(
            '[data-bind="fadeVisible: !window.router.sac.isActive() && window.paymentData.isPaymentButtonVisible(), click: submit, disable: window.checkout.disablePaymentButton"]'
          ).removeClass("custom-paypal-rt");
          $(".payment-confirmation-wrap").show();
        }
        if (noRTCardsFlag == true) {
          setTimeout(() => {
            if (
              $("#payment-group-PayPalRTPaymentGroup").hasClass(
                "payment-group-item active"
              )
            ) {
              $(".payment-confirmation-wrap").hide();
            }
          }, 1000);
        } else {
          setTimeout(() => {
            if (
              $("#payment-group-PayPalRTPaymentGroup").hasClass(
                "payment-group-item active"
              )
            ) {
              $(".payment-confirmation-wrap").show();
            }
          }, 1000);
        }
      }
      if (RTInterval) clearInterval(RTInterval);
    }, 1000);
  } else {
    let passes = 0;
    RTInterval = setInterval(() => {
      if (passes >= 10) {
        clearInterval(RTInterval);
      }
      if ($("#payment-group-PayPalRTPaymentGroup").hasClass("active")) {
        $(".payment-confirmation-wrap").hide();
        passes++;
      } else {
        $(".payment-confirmation-wrap").show();
        clearInterval(RTInterval);
      }
    }, 500);
    return null;
  }
}

function is_not_loggedin() {
  var PaypalRTNLSubtitle = document.createElement("p");
  PaypalRTNLSubtitle.classList.add("payment-paypal-subtitle");
  PaypalRTNLSubtitle.innerHTML = current_lenguage.message10;
  var PaypalRTNLUl = document.createElement("ul");
  PaypalRTNLUl.classList.add("payment-paypal-benefits");
  PaypalRTNLUl.classList.add("unstyled");
  PaypalRTNLUl.classList.add("row-fluid");
  PaypalRTNLUl.innerHTML =
    '<li class="payment-paypal-benefit payment-paypal-benefit-protection span4"><p class="payment-paypal-benefit-title">' +
    current_lenguage.message11 +
    '</p><p class="payment-paypal-benefit-description">' +
    current_lenguage.message12 +
    '</p></li><li class="payment-paypal-benefit payment-paypal-benefit-easy span4"><p class="payment-paypal-benefit-title">' +
    current_lenguage.message13 +
    '</p><p class="payment-paypal-benefit-description">' +
    current_lenguage.message14 +
    '</p></li><li class="payment-paypal-benefit payment-paypal-benefit-safe span4"><p class="payment-paypal-benefit-title">' +
    current_lenguage.message15 +
    '</p><p class="payment-paypal-benefit-description">' +
    current_lenguage.message16 +
    "</p></li>";
  var PayPalRTNLFoottext = document.createElement("p");
  PayPalRTNLFoottext.classList.add("payment-paypal-postscript");
  PayPalRTNLFoottext.classList.add("row-fluid");
  PayPalRTNLFoottext.style.marginTop = "25px";
  PayPalRTNLFoottext.innerHTML =
    '<span class="span9">' + current_lenguage.message17 + "</span>";
  var PaypalRTNLHideButton = document.createElement("button");
  PaypalRTNLHideButton.setAttribute("id", "PaypalInit");
  PaypalRTNLHideButton.innerHTML = current_lenguage.message18;
  PaypalRTNLHideButton.classList.add("login-button");
  PaypalRTNLHideButton.setAttribute("type", "button");
  PaypalRTNLHideButton.onclick = function () {
    vtexid.start();
  };

  PaypalRTNLHideButton.setAttribute("style", "display:none;");
  $(".box-payment-group2.box-payment-option.PayPalRTPaymentGroup").append(
    PaypalRTNLSubtitle
  );
  $(".box-payment-group2.box-payment-option.PayPalRTPaymentGroup").append(
    PaypalRTNLUl
  );
  $(".box-payment-group2.box-payment-option.PayPalRTPaymentGroup").append(
    PayPalRTNLFoottext
  );
  $(".box-payment-group2.box-payment-option.PayPalRTPaymentGroup").append(
    PaypalRTNLHideButton
  );
}

async function buildForm() {
  let a = await getBillingAgreements();
  document.getElementById("table").innerHTML = "";
  if (a.hasOwnProperty("tokens") && a.tokens.length > 0) {
    noRTCardsFlag = false;
    terminosCondicionesRT();
    for (let index = 0; index < a.tokens.length; index++) {
      let trash = document.createRange();
      let trashIcon = trash.createContextualFragment(` 
      <svg fill="#90A0A0" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" width="24px" height="24px"><path d="M 10 2 L 9 3 L 4 3 L 4 5 L 5 5 L 5 20 C 5 20.522222 5.1913289 21.05461 5.5683594 21.431641 C 5.9453899 21.808671 6.4777778 22 7 22 L 17 22 C 17.522222 22 18.05461 21.808671 18.431641 21.431641 C 18.808671 21.05461 19 20.522222 19 20 L 19 5 L 20 5 L 20 3 L 15 3 L 14 2 L 10 2 z M 7 5 L 17 5 L 17 20 L 7 20 L 7 5 z M 9 7 L 9 18 L 11 18 L 11 7 L 9 7 z M 13 7 L 13 18 L 15 18 L 15 7 L 13 7 z"/></svg>
    `);
      let TR = document.createElement("tr");
      let TRSelect = document.createElement("tr");
      let TDSelect = document.createElement("td");
      let TDInput = document.createElement("td");
      let TDEmail = document.createElement("td");
      let TDToken = document.createElement("td");
      let TDTrash = document.createElement("td");
      let IN = document.createElement("input");
      let LA = document.createElement("label");
      let DI = document.createElement("div");
      IN.type = "radio";
      IN.name = "payment";
      IN.id = "payment" + index;
      LA.htmlFor = "payment" + index;
      LA.innerText = a.tokens[index].email;
      LA.className = "paypal-email-text";
      DI.setAttribute("data-email", a.tokens[index].email);
      IN.setAttribute("data-email", a.tokens[index].email);
      DI.setAttribute(
        "onClick",
        'cancelBillingAgreement(this.getAttribute("data-email"));'
      );
      IN.setAttribute(
        "onClick",
        'postFinancialOptionsWithRetry(this.getAttribute("data-email"));updateSelectedInfo(this.getAttribute("data-email")),document.getElementById("paypal-buy-container").classList.remove("no-show");'
      );
      DI.appendChild(trashIcon);
      TDTrash.append(DI);
      TDInput.appendChild(IN);
      TDEmail.appendChild(LA);
      TR.appendChild(TDInput);
      TR.appendChild(TDEmail);
      TR.appendChild(TDTrash);
      TDSelect.id = "select" + a.tokens[index].email;
      TDSelect.className = "TRSelect";
      TDSelect.colSpan = 3;
      TRSelect.appendChild(TDSelect);
      document.getElementById("table").appendChild(TR);
      document.getElementById("table").appendChild(TRSelect);
    }
    document.getElementById("main-paypal").classList.remove("no-show");
    document.getElementById("paypal-loading").classList.add("no-show");
    document.getElementById("no-contracts-paypal").classList.add("no-show");
    document
      .getElementById("no-contract-text-main")
      .classList.remove("no-show");
    document.getElementById("select-token-text").classList.remove("no-show");
    document.getElementById("new-contract-paypal").classList.remove("no-show");
    document.getElementById("no-contract-paypal").classList.add("no-show");
    createBillingAgreement();
    check_if_selected(a);
  } else {
    noRTCardsFlag = true;
    document.getElementById("main-paypal").classList.remove("no-show");
    document.getElementById("no-contracts-paypal").classList.remove("no-show");
    document.getElementById("paypal-loading").classList.add("no-show");
    document.getElementById("no-contract-text-main").classList.add("no-show");
    document.getElementById("select-token-text").classList.add("no-show");
    document.getElementById("paypal-buy-container").classList.add("no-show");
    document.getElementById("new-contract-paypal").classList.add("no-show");
    document.getElementById("no-contract-paypal").classList.remove("no-show");
    createBillingAgreement();
    terminosCondicionesRT();
    $("#payment-data-submit").hide();
  }
}

async function getBillingAgreements() {
  let client_email = vtexjs.checkout.orderForm.clientProfileData.email;
  billing = await fetch(
    `/api/io/_v/paypalstore.payment-provider/v0/billingAgreement/` +
    client_ID +
    "?email=" +
    client_email,
    {
      method: "GET",
      redirect: "follow",
    }
  )
    .then((response) => response.json())
    .catch((error) => console.log("error", error));
  return billing;
}
async function getBillingAgreementsExternal() {
  const client_email = vtexjs.checkout.orderForm.clientProfileData.email;
  billing = await fetch(
    `/api/io/_v/paypalstore.payment-provider/v1/billingAgreementsExternal/${client_email}`,
    {
      method: "GET",
      redirect: "follow",
    }
  )
    .then(async (response) => {
      const dataBilling = await response.json();
      return [dataBilling, false];
    })
    .catch((error) => [{}, true]);
  return billing;
}
function nativeVTEXPromos() {
  if (
    vtexjs?.checkout?.orderForm &&
    vtexjs?.checkout?.orderForm?.ratesAndBenefitsData
      ?.rateAndBenefitsIdentifiers
  ) {
    let offerings =
      vtexjs?.checkout?.orderForm?.ratesAndBenefitsData
        ?.rateAndBenefitsIdentifiers;
    let offeringsArray = [];
    offerings.forEach((offer) => {
      if (offer.id) {
        offeringsArray.push({ id: offer.id });
      }
    });
    return offeringsArray;
  } else {
    return [];
  }
}

// Only get Token
function getTokenByEmail(data, email) {
  for (let i = 0; i < data.length; i++) {
    if (data[i].email === email) {
      return data[i].token;
    }
  }
  return null; // Devuelve null si no se encuentra el email
}

async function postFinancialOptionsWithRetry(email) {
  // let native_promos = nativeVTEXPromos();


  let price = vtexjs.checkout.orderForm.value;
  let country = vtexjs.checkout.orderForm.storePreferencesData.countryCode;
  let currency = vtexjs.checkout.orderForm.storePreferencesData.currencyCode;
  const basicAuth = btoa(`${paypal_sdk_clientID}:`);
  const fetchDataWithRetry = async (retryCount = 5) => {
    const controller = new AbortController();

    for (let attempt = 1; attempt <= retryCount; attempt++) {
      try {
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        const [dataBilling, errorBilling] =
          await getBillingAgreementsExternal();

        const token = getTokenByEmail(dataBilling.tokens, email);
        console.log("dataBilling ::::", token)
        if (errorBilling) {
          throw new Error(`HTTP error! getBillingAgreementsExternal`);
        }
        if (!dataBilling.tokens[0].token) {
          throw new Error(`Doesn't exists the billingAgreementId`);
        }
        const PAYPAL_ENVIRONMENT =
          PAYPAL_MODE === "PRODUCTION"
            ? "https://api.paypal.com"
            : "https://api.sandbox.paypal.com";
        const response = await fetch(
          `${PAYPAL_ENVIRONMENT}/v1/credit/calculated-financing-options`,
          {
            method: "POST",
            headers: { Authorization: `Basic ${basicAuth}` },
            redirect: "follow",
            body: JSON.stringify({
              financing_country_code: ISO3toISO2(country),
              transaction_amount: {
                value: String(price / 100),
                currency_code: currency,
              },
              funding_instrument: {
                type: "BILLING_AGREEMENT",
                billing_agreement: {
                  billing_agreement_id: token,
                },
              },
            }),
            signal: controller.signal,
          }
        );

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const financialOp = await response.json();
        const mappedOptions =
          financialOp?.financing_options[0].qualifying_financing_options.map(
            (option) => ({
              term: option.credit_financing.term,
              interval_duration: option.credit_financing.interval_duration,
            })
          );
        let ms_config_acdc = await msi_config_acdc();
        updateOptionsMSI(email, { options: mappedOptions }, ms_config_acdc);
        return financialOp;
      } catch (error) {
        console.error(
          `Error posting financial options (attempt ${attempt}):`,
          error
        );

        if (attempt < retryCount) {
          await new Promise((resolve) => setTimeout(resolve, 500));
        } else {
          let ms_config_acdc = await msi_config_acdc();
          updateOptionsMSI(email, [], ms_config_acdc);
          return [];
        }
      }
    }
  };

  return fetchDataWithRetry();
}

async function msi_config_acdc() {
  const fetchData = async () => {
    try {
      var myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      var requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow",
      };

      const response = await fetch(
        "/api/io/_v/paypalstore.payment-provider/v0/store-msi-config",
        requestOptions
      );

      const jsonData = await response.json();
      /* console.log(jsonData) */
      return jsonData;
    } catch (error) {
      console.error("Error fetching data:", error);
      return false;
    }
  };

  let msi_cards = await fetchData();
  return msi_cards;
}

function updateOptionsMSI(email, terms, ms_config_rt) {
  $("#msi-select").remove();
  $("#msi-text").remove();
  if (ms_config_rt?.data?.enablemsi != true && terms?.options?.length >= 1) {
    let PS = document.createElement("p");
    PS.className = "msi-text";
    PS.id = "msi-text";
    let SE = document.createElement("select");
    let DOP = document.createElement("option");
    PS.innerHTML = current_lenguage.message20;
    SE.id = "msi-select";
    DOP.value = 1;
    DOP.innerHTML = current_lenguage.message21;
    DOP.setAttribute("data-term", terms.options[0].interval_duration);
    /*     DOP.setAttribute("hidden", "hidden");
     */ SE.setAttribute("data-email", email);
    SE.setAttribute("data-default-term", terms.options[0].interval_duration);
    SE.setAttribute(
      "onChange",
      'updateSelectedInfo(this.getAttribute("data-email"),this.value);'
    );
    SE.appendChild(DOP);
    const orderFormValue = vtexjs?.checkout?.orderForm?.value;
    terms.options.slice(1).forEach((option, index) => {
      if (true) {
        let OP = document.createElement("option");
        OP.value = option.term;
        OP.innerHTML = option.term + " " + current_lenguage.message22;
        OP.setAttribute("data-term", option.interval_duration);
        SE.appendChild(OP);
        document.getElementById("select" + email).append(PS);
        document.getElementById("select" + email).append(SE);
      }
    });
  } else if (
    ms_config_rt?.data?.enablemsi == true &&
    terms?.options?.length >= 1
  ) {
    let PS = document.createElement("p");
    PS.className = "msi-text";
    PS.id = "msi-text";
    let SE = document.createElement("select");
    let DOP = document.createElement("option");
    PS.innerHTML = current_lenguage.message20;
    SE.id = "msi-select";
    DOP.value = 1;
    DOP.innerHTML = current_lenguage.message21;
    DOP.setAttribute("data-term", terms.options[0].interval_duration);
    /* DOP.setAttribute("hidden", "hidden"); */
    SE.setAttribute("data-email", email);
    SE.setAttribute("data-default-term", terms.options[0].interval_duration);
    SE.setAttribute(
      "onChange",
      'updateSelectedInfo(this.getAttribute("data-email"),this.value);'
    );
    SE.appendChild(DOP);
    const orderFormValue = vtexjs?.checkout?.orderForm?.value;
    terms.options.slice(1).forEach((option, index) => {
      const configMatch = ms_config_rt.data.config.some((config) => {
        return (
          option.term === config.term && orderFormValue > config.amount * 100
        );
      });
      if (configMatch) {
        let OP = document.createElement("option");
        OP.value = option.term;
        OP.innerHTML = option.term + " " + current_lenguage.message22;
        OP.setAttribute("data-term", option.interval_duration);
        SE.appendChild(OP);
        document.getElementById("select" + email).append(PS);
        document.getElementById("select" + email).append(SE);
      }
    });
  } else {
    let PS = document.createElement("p");
    PS.className = "msi-text";
    PS.id = "msi-text";
    PS.innerHTML = current_lenguage.message19;
    document.getElementById("select" + email).append(PS);
  }
}

async function cancelBillingAgreement(email) {
  document.getElementById("main-paypal").classList.add("no-show");
  document.getElementById("paypal-loading").classList.remove("no-show");
  cancelAgreement = await fetch(
    `/api/io/_v/paypalstore.payment-provider/v0/billingAgreement/` +
    client_ID +
    "/cancelAgreement/" +
    email,
    {
      method: "POST",
      redirect: "follow",
    }
  )
    .then((response) => response.json())
    .catch((error) => console.log("error", error));
  buildForm();
}

async function updateSelectedInfo(email) {
  var data;
  if ($("#msi-select").val()) {
    let select = document.getElementById("msi-select");
    let interval_duration = parseInt($("#msi-select").val());
    let term = select.querySelector(":checked").getAttribute("data-term");
    data = JSON.stringify({
      emailToken: email,
      msi: {
        interval_duration: interval_duration,
        term: term,
      },
    });
  } else {
    data = JSON.stringify({
      emailToken: email,
    });
  }
  selectedInfo = await fetch(
    `/api/io/_v/paypalstore.payment-provider/v0/billingAgreement/setSelectedTokenAndMSI/` +
    client_ID,
    {
      method: "PUT",
      redirect: "follow",
      body: data,
    }
  )
    .then((response) => response.json())
    .catch((error) => console.log("error", error));
}

async function createBillingAgreement() {
  let client_email = vtexjs.checkout.orderForm.clientProfileData.email;
  createInfo = await fetch(
    `/api/io/_v/paypalstore.payment-provider/v0/billingAgreement`,
    {
      method: "POST",
      redirect: "follow",
      body: JSON.stringify({
        clientProfileId: client_ID,
        email: client_email,
      }),
    }
  )
    .then((response) => response.json())
    .catch((error) => console.log("error", error));
  $("#paypal-button-container").empty();
  document
    .getElementById("paypal-button-container")
    .classList.remove("no-show");
  if (createInfo.status == 500) {
    vtex.checkout.MessageUtils.showPaymentUnauthorizedMessage({
      text: createInfo.stack,
    });
  } else {
    renderButtonPaypal(createInfo.token);
  }
}

async function activateBillingAgreement(token) {
  activate = await fetch(
    `/api/io/_v/paypalstore.payment-provider/v0/billingAgreement/activate?ba_token=` +
    token,
    {
      method: "POST",
      redirect: "follow",
    }
  )
    .then((response) => response.json())
    .catch((error) => console.log("error", error));
  buildForm();
}

function renderButtonPaypal(token) {
  let FUNDING_SOURCES = [paypal.FUNDING.PAYPAL];
  FUNDING_SOURCES.forEach((fundingSource) => {
    const button = paypal.Buttons({
      style: {
        color: "white",
        shape: "rect",
        label: "paypal",
      },
      fundingSource: fundingSource,
      createBillingAgreement: function (data, actions) {
        document.getElementById("main-paypal").classList.add("no-show");
        document.getElementById("paypal-loading").classList.remove("no-show");
        return token;
      },
      onCancel: () => {
        document.getElementById("main-paypal").classList.remove("no-show");
        document.getElementById("paypal-loading").classList.add("no-show");
      },
      onApprove: (data) => {
        activateBillingAgreement(token);
        $("#paypal-button-container").empty();
      },
    });
    const button_new = paypal.Buttons({
      style: {
        layout: "vertical",
        color: "gold",
        shape: "pill",
        label: "pay",
        size: "medium",
      },
      fundingSource: fundingSource,
      createBillingAgreement: function (data, actions) {
        document.getElementById("main-paypal").classList.add("no-show");
        document.getElementById("paypal-loading").classList.remove("no-show");
        return token;
      },
      onCancel: () => {
        document.getElementById("main-paypal").classList.remove("no-show");
        document.getElementById("paypal-loading").classList.add("no-show");
      },
      onApprove: (data) => {
        activateBillingAgreement(token);
        $("#paypal-button-no-contract").empty();
      },
    });
    $("#paypal-button-container").empty();
    $("#paypal-button-no-contract").empty();
    button.render("#paypal-button-container");
    button_new.render("#paypal-button-no-contract");
  });
}

function check_if_selected(response) {
  if (response.selectedToken.hasOwnProperty("email")) {
    $('input[data-email="' + response.selectedToken.email + '"]').prop(
      "checked",
      true
    );
    $('input[data-email="' + response.selectedToken.email + '"]').trigger(
      "onclick"
    );
    document.getElementById("paypal-buy-container").classList.remove("no-show");
  } else {
    document.getElementById("paypal-buy-container").classList.add("no-show");
  }
}

let client_ID;

function initPaypalRT() {
  console.log("Paypal RT version 2.0.2");
  setTimeout(async function () {
    await getLocale();
    $(".box-payment-group2.box-payment-option.PayPalRTPaymentGroup").empty();
    $(".box-payment-group2.box-payment-option.PayPalRTPaymentGroup").append(
      PayPalRTBody
    );
    $("head").append(stylefrag);
    if (vtexjs.checkout.orderForm.loggedIn == true) {
      client_ID = vtexjs.checkout.orderForm.userProfileId;
      setTimeout(function () {
        if ($("#main-paypal").length) {
          buildForm();
        } else {
          initPaypalRT();
        }
      }, 1000);
    } else if (vtexjs.checkout.orderForm.loggedIn == false) {
      if ($("#main-paypal").length) {
        document.getElementById("paypal-loading").classList.add("no-show");
        document
          .getElementById("no-contract-text-main")
          .classList.add("no-show");
        is_not_loggedin();
        if ($("#payment-group-PayPalRTPaymentGroup").hasClass("active")) {
          vtexid.start();
          setTimeout(function () {
            $("#PaypalInit").show();
          }, 1000);
        }
        document
          .getElementById("payment-group-PayPalRTPaymentGroup")
          .addEventListener("click", function () {
            if (
              $("#payment-group-PayPalRTPaymentGroup").hasClass("active") &&
              document.getElementById("main-paypal") &&
              vtexjs.checkout.orderForm.loggedIn == false
            ) {
              vtexid.start();
              setTimeout(function () {
                $("#PaypalInit").show();
              }, 1000);
            }
          });
      } else {
        initPaypalRT();
      }
    } else {
      console.error("PayPal RT Service - VtexJS Error");
    }
  }, 2000);
}

$(document).ready(function () {
  if (window.location.hash.indexOf("payment") != -1) {
    initPaypalRT();
  }
  window.addEventListener("hashchange", function () {
    if (window.location.hash.indexOf("payment") != -1) {
      initPaypalRT();
    }
  });
});

$(document).ready(function () {
  if (window.location.hash.indexOf("payment") != -1) {
    setTimeout(function () {
      $("#payment-group-PayPalRTPaymentGroup span").text("");
      $("#payment-group-PayPalRTPaymentGroup span").text(paypal_rt_paymentname);
    }, 800);
  }

  window.addEventListener("hashchange", function () {
    if (window.location.hash.indexOf("payment") != -1) {
      $("#payment-group-PayPalRTPaymentGroup span").text("");
      $("#payment-group-PayPalRTPaymentGroup span").text(paypal_rt_paymentname);
    }
  });
});

$(window).on("orderFormUpdated.vtex", function (evt, orderForm) {
  if (window.location.hash.indexOf("payment") != -1) {
    terminosCondicionesRT();
    if (!$("#main-paypal").length) {
      initPaypalRT();
    }
    $("#payment-group-PayPalRTPaymentGroup span").text("");
    $("#payment-group-PayPalRTPaymentGroup span").text(paypal_rt_paymentname);
  }
  terminosCondicionesRT();
});

async function getLocale() {
  const fetchData = async () => {
    try {
      var myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      var requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow",
      };

      const response = await fetch(
        "/api/io/_v/paypalstore.payment-provider/v0/key/public",
        requestOptions
      );

      const jsonData = await response.json();
      return jsonData;
    } catch (error) {
      console.error("Error fetching data:", error);
      return false;
    }
  };

  let data = await fetchData();

  if (data && data.language) {
    if (data.language == "ES") {
      current_lenguage = paypal_lenguage_spanish;
    } else if (data.language == "EN") {
      current_lenguage = paypal_lenguage_english;
    } else if (data.language == "PT") {
      current_lenguage = paypal_lenguage_portuguese;
    } else {
      current_lenguage = paypal_lenguage_english;
    }
  } else {
    current_lenguage = paypal_lenguage_english;
  }

  if (data && data?.tcCheckboxIdentifier) {
    terminosRT = data.tcCheckboxIdentifier;
  } else {
    $(".payment-confirmation-wrap").hide();
  }

  if (
    current_lenguage &&
    (!terminosRT || terminosRT == "" || terminosRT == null)
  ) {
    PayPalRTBody =
      `
        <div id="paypal-loading" style="width: 100%;height: auto;margin: auto;display: flex; flex-direction: column; justify-content: space-around;">
          <div id="loader"></div>
        </div> 
        
        <div id="main-paypal" class="no-show" style="width: 100%;height: auto;margin: auto;display: flex; flex-direction: column; justify-content: space-around;">
          
          <p id="select-token-text" class="paypal-email-text no-show"><p class="payment-paypal-subtitle">` +
      current_lenguage.message1 +
      `</p></p>
          <form id="form-p" action="" style="display: flex; align-items: center;">
          <table style="width: 100%;">
              <tbody id="table"></tbody>
          </table>
          </form>
          <ul id="no-contracts-paypal" class="payment-paypal-benefits unstyled row-fluid"><li class="payment-paypal-benefit payment-paypal-benefit-protection span4"><p class="payment-paypal-benefit-title">` +
      current_lenguage.message2 +
      `</p></li><li class="payment-paypal-benefit payment-paypal-benefit-easy span4"><p class="payment-paypal-benefit-title">` +
      current_lenguage.message3 +
      `</p></li><li class="payment-paypal-benefit payment-paypal-benefit-safe span4"><p class="payment-paypal-benefit-title">` +
      current_lenguage.message4 +
      `</p></li></ul>
          <p id="no-contracts-paypal" class="payment-paypal-help"><span class="payment-paypal-help-text"></p>

          <div id="paypal-buy-container" class="no-show" style="display: flex; flex-direction: column; padding-left: 10px; padding-right: 10px;margin-top: 10px;width:100%;">
              <p id="no-contract-text-main" class="no-contract-text-button-main"><strong>` +
      current_lenguage.message5 +
      `</strong></p>
              <button style="background-color: #ffc43a;padding: 0.5rem;border: none;border-radius: 5rem;text-align: center;cursor: pointer; margin: auto;width:250px; font-family: 'Inter', sans-serif;">` +
      current_lenguage.message6 +
      `<img style="height: 1rem; margin-left: 10px;" src="https://www.paypalobjects.com/digitalassets/c/website/logo/full-text/pp_fc_hl.svg"></img></button>
          </div>

          <div id="new-contract-paypal"  class="no-show" style="display:flex;flex-direction: column;">
              <div id="paypal-buy-container" style="display: flex; padding-left: 10px; padding-right: 10px;margin-top: 30px;">
              <p class="no-contract-text-button-main">` +
      current_lenguage.message7 +
      `</p>
              <div id="paypal-button-container" class="no-show"></div>
              </div>
          </div>

          <div id="no-contract-paypal" class="no-show" style="display:flex;flex-direction: column;">
              <div id="paypal-buy-container" style="display: flex; flex-direction: column; padding-left: 10px; padding-right: 10px;margin-top: 30px; margin: auto;width: 250px;">
                  <p class="no-contract-text-button-main">` +
      current_lenguage.message8 +
      `</p>
                  <div id="paypal-button-no-contract"></div>
              </div>
          </div>
          
        </div>
        
        <div id="not-logged-in-paypal" class="no-show" style="width: 100%;height: auto;margin: auto;display: flex; flex-direction: column; justify-content: space-around;">
          <p class="not-logged-text">` +
      current_lenguage.message9 +
      `</p>
        </div>
      `;
  } else if (
    current_lenguage &&
    terminosRT &&
    terminosRT != "" &&
    terminosRT != null
  ) {
    PayPalRTBody =
      `
      <div id="paypal-loading" style="width: 100%;height: auto;margin: auto;display: flex; flex-direction: column; justify-content: space-around;">
        <div id="loader"></div>
      </div> 
      
      <div id="main-paypal" class="no-show" style="width: 100%;height: auto;margin: auto;display: flex; flex-direction: column; justify-content: space-around;">
        
        <p id="select-token-text" class="paypal-email-text no-show"><p class="payment-paypal-subtitle">` +
      current_lenguage.message1 +
      `</p></p>
        <form id="form-p" action="" style="display: flex; align-items: center;">
        <table style="width: 100%;">
            <tbody id="table"></tbody>
        </table>
        </form>
        <ul id="no-contracts-paypal" class="payment-paypal-benefits unstyled row-fluid"><li class="payment-paypal-benefit payment-paypal-benefit-protection span4"><p class="payment-paypal-benefit-title">` +
      current_lenguage.message2 +
      `</p></li><li class="payment-paypal-benefit payment-paypal-benefit-easy span4"><p class="payment-paypal-benefit-title">` +
      current_lenguage.message3 +
      `</p></li><li class="payment-paypal-benefit payment-paypal-benefit-safe span4"><p class="payment-paypal-benefit-title">` +
      current_lenguage.message4 +
      `</p></li></ul>
        <p id="no-contracts-paypal" class="payment-paypal-help"><span class="payment-paypal-help-text"></p>

        <div id="paypal-buy-container" class="no-show" style="display: none; flex-direction: column; padding-left: 10px; padding-right: 10px;margin-top: 10px;width:100%;">
            <p id="no-contract-text-main" class="no-contract-text-button-main"><strong>` +
      current_lenguage.message5 +
      `</strong></p>
            <button style="background-color: #ffc43a;padding: 0.5rem;border: none;border-radius: 5rem;text-align: center;cursor: pointer; margin: auto;width:250px; font-family: 'Inter', sans-serif;">` +
      current_lenguage.message6 +
      `<img style="height: 1rem; margin-left: 10px;" src="https://www.paypalobjects.com/digitalassets/c/website/logo/full-text/pp_fc_hl.svg"></img></button>
        </div>

        <div id="new-contract-paypal"  class="no-show" style="display:flex;flex-direction: column;">
            <div id="paypal-buy-container" style="display: flex; padding-left: 10px; padding-right: 10px;margin-top: 30px;">
            <p class="no-contract-text-button-main">` +
      current_lenguage.message7 +
      `</p>
            <div id="paypal-button-container" class="no-show"></div>
            </div>
        </div>

        <div id="no-contract-paypal" class="no-show" style="display:flex;flex-direction: column;">
            <div id="paypal-buy-container" style="display: flex; flex-direction: column; padding-left: 10px; padding-right: 10px;margin-top: 30px; margin: auto;width: 250px;">
                <p class="no-contract-text-button-main">` +
      current_lenguage.message8 +
      `</p>
                <div id="paypal-button-no-contract"></div>
            </div>
        </div>
        
      </div>
      
      <div id="not-logged-in-paypal" class="no-show" style="width: 100%;height: auto;margin: auto;display: flex; flex-direction: column; justify-content: space-around;">
        <p class="not-logged-text">` +
      current_lenguage.message9 +
      `</p>
      </div>
    `;
  }
}

let paypal_lenguage_spanish = {
  message1: "Paga con PayPal",
  message2: "Protección al Comprador",
  message3: "Fácil y cómodo",
  message4: "Más seguro",
  message5: "Finaliza tu compra",
  message6: "Pagar con",
  message7: "o haz clic en el botón blanco para pagar con otra cuenta PayPal",
  message8: "Finaliza tu compra",
  message9: "Para poder continuar, es necesario que te identifiques.",
  message10: "¿Por qué comprar con PayPal?",
  message11: "Protección al Comprador",
  message12: "Tus compras están protegidas por 180 días*",
  message13: "Fácil y rápido",
  message14: "Usa tu e-mail y contraseña para pagar",
  message15: "Más seguro",
  message16: "Tus datos financieros no serán compartidos",
  message17:
    "Sujeto al cumplimiento de los requisitos del Programa de protección del comprador",
  message18: "INICIAR SESIÓN",
  message19: "Meses sin intereses no disponibles",
  message20: "Puedes diferir tu pago a meses",
  message21: "Elige un plazo",
  message22: "Meses sin Intereses",
};

let paypal_lenguage_english = {
  message1: "Pay with PayPal",
  message2: "Buyer Protection",
  message3: "Easy and comfortable ",
  message4: "Safer",
  message5: "Complete your purchase",
  message6: "Pay with",
  message7: "or click on the white button to pay with another PayPal account",
  message8: "Complete your purchase",
  message9: "To continue, identification is required.",
  message10: "Why buy with PayPal?",
  message11: "Buyer Protection",
  message12: "Your purchases are protected for 180 days*",
  message13: "Easy and fast",
  message14: "Use your email and password to pay",
  message15: "Safer",
  message16: "Your financial information will not be shared",
  message17:
    "Subject to meeting compliance Buyer Protection Program requirements",
  message18: "LOG IN",
  message19: "Installments not available",
  message20: "You can defer your payment in installments",
  message21: "Installments",
  message22: "Installments",
};

let paypal_lenguage_portuguese = {
  message1: "Pague com o PayPal",
  message2: "Proteção ao Comprador",
  message3: "Fácil e conveniente",
  message4: "Mais seguro",
  message5: "Finalize a sua compra",
  message6: "Pagar com",
  message7: "ou clique no botão branco para pagar com outra conta do PayPal",
  message8: "Finalize a sua compra",
  message9: "Para continuar, é necessário que você se identifique.",
  message10: "Por que comprar com o PayPal?",
  message11: "Proteção ao Comprador",
  message12: "As suas compras estão protegidas por 180 dias*",
  message13: "Fácil e rápido",
  message14: "Use o seu e-mail e senha para pagar",
  message15: "Mais seguro",
  message16: "Os seus dados financeiros não serão compartilhados",
  message17:
    "Sujeito ao cumprimento dos requisitos do Programa de Proteção ao Comprador",
  message18: "INICIAR SESSÃO",
  message19: "Parcelas não disponíveis",
  message20: "Você pode parcelar o seu pagamento em meses",
  message21: "Parcelas",
  message22: "Parcelas",
};

function ISO3toISO2(countryCodeISO3) {
  const countryISOMapping = {
    ABW: "AW",
    AFG: "AF",
    AGO: "AO",
    AIA: "AI",
    ALA: "AX",
    ALB: "AL",
    AND: "AD",
    ANT: "AN",
    ARE: "AE",
    ARG: "AR",
    ARM: "AM",
    ASM: "AS",
    ATA: "AQ",
    ATF: "TF",
    ATG: "AG",
    AUS: "AU",
    AUT: "AT",
    AZE: "AZ",
    BDI: "BI",
    BEL: "BE",
    BEN: "BJ",
    BFA: "BF",
    BGD: "BD",
    BGR: "BG",
    BHR: "BH",
    BHS: "BS",
    BIH: "BA",
    BLM: "BL",
    BLR: "BY",
    BLZ: "BZ",
    BMU: "BM",
    BOL: "BO",
    BRA: "BR",
    BRB: "BB",
    BRN: "BN",
    BTN: "BT",
    BVT: "BV",
    BWA: "BW",
    CAF: "CF",
    CAN: "CA",
    CCK: "CC",
    CHE: "CH",
    CHL: "CL",
    CHN: "CN",
    CIV: "CI",
    CMR: "CM",
    COD: "CD",
    COG: "CG",
    COK: "CK",
    COL: "CO",
    COM: "KM",
    CPV: "CV",
    CRI: "CR",
    CUB: "CU",
    CXR: "CX",
    CYM: "KY",
    CYP: "CY",
    CZE: "CZ",
    DEU: "DE",
    DJI: "DJ",
    DMA: "DM",
    DNK: "DK",
    DOM: "DO",
    DZA: "DZ",
    ECU: "EC",
    EGY: "EG",
    ERI: "ER",
    ESH: "EH",
    ESP: "ES",
    EST: "EE",
    ETH: "ET",
    FIN: "FI",
    FJI: "FJ",
    FLK: "FK",
    FRA: "FR",
    FRO: "FO",
    FSM: "FM",
    GAB: "GA",
    GBR: "GB",
    GEO: "GE",
    GGY: "GG",
    GHA: "GH",
    GIB: "GI",
    GIN: "GN",
    GLP: "GP",
    GMB: "GM",
    GNB: "GW",
    GNQ: "GQ",
    GRC: "GR",
    GRD: "GD",
    GRL: "GL",
    GTM: "GT",
    GUF: "GF",
    GUM: "GU",
    GUY: "GY",
    HKG: "HK",
    HMD: "HM",
    HND: "HN",
    HRV: "HR",
    HTI: "HT",
    HUN: "HU",
    IDN: "ID",
    IMN: "IM",
    IND: "IN",
    IOT: "IO",
    IRL: "IE",
    IRN: "IR",
    IRQ: "IQ",
    ISL: "IS",
    ISR: "IL",
    ITA: "IT",
    JAM: "JM",
    JEY: "JE",
    JOR: "JO",
    JPN: "JP",
    KAZ: "KZ",
    KEN: "KE",
    KGZ: "KG",
    KHM: "KH",
    KIR: "KI",
    KNA: "KN",
    KOR: "KR",
    KWT: "KW",
    LAO: "LA",
    LBN: "LB",
    LBR: "LR",
    LBY: "LY",
    LCA: "LC",
    LIE: "LI",
    LKA: "LK",
    LSO: "LS",
    LTU: "LT",
    LUX: "LU",
    LVA: "LV",
    MAC: "MO",
    MAF: "MF",
    MAR: "MA",
    MCO: "MC",
    MDA: "MD",
    MDG: "MG",
    MDV: "MV",
    MEX: "MX",
    MHL: "MH",
    MKD: "MK",
    MLI: "ML",
    MLT: "MT",
    MMR: "MM",
    MNE: "ME",
    MNG: "MN",
    MNP: "MP",
    MOZ: "MZ",
    MRT: "MR",
    MSR: "MS",
    MTQ: "MQ",
    MUS: "MU",
    MWI: "MW",
    MYS: "MY",
    MYT: "YT",
    NAM: "NA",
    NCL: "NC",
    NER: "NE",
    NFK: "NF",
    NGA: "NG",
    NIC: "NI",
    NIU: "NU",
    NLD: "NL",
    NOR: "NO",
    NPL: "NP",
    NRU: "NR",
    NZL: "NZ",
    OMN: "OM",
    PAK: "PK",
    PAN: "PA",
    PCN: "PN",
    PER: "PE",
    PHL: "PH",
    PLW: "PW",
    PNG: "PG",
    POL: "PL",
    PRI: "PR",
    PRK: "KP",
    PRT: "PT",
    PRY: "PY",
    PSE: "PS",
    PYF: "PF",
    QAT: "QA",
    REU: "RE",
    ROU: "RO",
    RUS: "RU",
    RWA: "RW",
    SAU: "SA",
    SDN: "SD",
    SEN: "SN",
    SGP: "SG",
    SGS: "GS",
    SHN: "SH",
    SJM: "SJ",
    SLB: "SB",
    SLE: "SL",
    SLV: "SV",
    SMR: "SM",
    SOM: "SO",
    SPM: "PM",
    SRB: "RS",
    SSD: "SS",
    STP: "ST",
    SUR: "SR",
    SVK: "SK",
    SVN: "SI",
    SWE: "SE",
    SWZ: "SZ",
    SYC: "SC",
    SYR: "SY",
    TCA: "TC",
    TCD: "TD",
    TGO: "TG",
    THA: "TH",
    TJK: "TJ",
    TKL: "TK",
    TKM: "TM",
    TLS: "TL",
    TON: "TO",
    TTO: "TT",
    TUN: "TN",
    TUR: "TR",
    TUV: "TV",
    TWN: "TW",
    TZA: "TZ",
    UGA: "UG",
    UKR: "UA",
    UMI: "UM",
    URY: "UY",
    USA: "US",
    UZB: "UZ",
    VAT: "VA",
    VCT: "VC",
    VEN: "VE",
    VGB: "VG",
    VIR: "VI",
    VNM: "VN",
    VUT: "VU",
    WLF: "WF",
    WSM: "WS",
    XKX: "XK",
    YEM: "YE",
    ZAF: "ZA",
    ZMB: "ZM",
    ZWE: "ZW",
  };
  return countryISOMapping[countryCodeISO3];
}
let lgpd = {

  init: function () {
      this.setup();
      this.start();
  },

  setup: function () {
      this.options = {
          lgpdBar: '.sy-lgpd',
          idButtonAccepted: '#lgpd-accepted',
          isActive: 'is--active'
      }
  },

  start: function () {
      let _self = this;

      if (localStorage.lgpdAccepted) {
          if (localStorage.userDefined == 'no') {
              _self.verificationUser();
          }
      } else {
          this.activeBar();
      }
  },

  activeBar: function () {
      let {
          lgpdBar,
          idButtonAccepted,
          isActive
      } = this.options,
          _self = this
      $(lgpdBar).addClass(isActive)
      $(idButtonAccepted).click(function () {
          _self.buttonAccepted()
      })
  },

  verificationUser: function () {
      let _self = this;

      $.ajax({
          type: 'GET',
          url: '/no-cache/profileSystem/getProfile',
          success: function (data) {
              if (data.IsUserDefined == false) {
                  localStorage.setItem("userDefined", "no");
              } else {
                  let id = data.UserId,
                      email = data.Email,
                      date = localStorage.getItem("lgpdAccepted");

                  lgpd.verificationRegister(id, email, date);
                  localStorage.setItem("userDefined", "yes");
              }
          }
      });
  },

  verificationRegister: function (id, email, date) {
      $.ajax({
          url: `/api/dataentities/CK/search?_fields=email&email=${email}&userID=${id}`,
          type: 'GET',
          dataType: 'json',
          crossDomain: true,
          headers: {
              'Accept': 'application/vnd.vtex.ds.v10+json',
              'Content-Type': 'application/json',
              'rest-range': 'resources=0-49'
          },
          success: function (data) {
              if(data.length == 0){
                  lgpd.registerUserMD(id, email, date);
              }
          }            
      });

  },

  registerUserMD: function (id, email, date) {
      const jsonData = JSON.stringify({
          userID: id,
          email: email,
          dateAccepted: date,
      });

      $.ajax({
          url: '/api/dataentities/CK/documents/',
          type: 'POST',
          data: jsonData,
          dataType: 'json',
          headers: {
              Accept: 'application/vnd.vtex.ds.v10+json',
              'Content-Type': 'application/json'
          }
      });
  },

  buttonAccepted: function () {
      let {
          lgpdBar,
          isActive
      } = this.options,
          _self = this,
          dateAccepted = new Date();

      $(lgpdBar).removeClass(isActive);
      localStorage.setItem("lgpdAccepted", dateAccepted);
      _self.verificationUser();
  }
}

lgpd.init();
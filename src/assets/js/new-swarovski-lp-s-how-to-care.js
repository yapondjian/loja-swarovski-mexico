var accordions = document.getElementsByClassName("accordion");
var panels = document.getElementsByClassName("panel");

for (var i = 0; i < accordions.length; i++) {
    accordions[i].addEventListener("click", function () {
        var panel = this.nextElementSibling;
        var isActive = panel.style.display === "block";

        for (var j = 0; j < panels.length; j++) {
            panels[j].style.display = "none";
            accordions[j].classList.remove("active");
        }

        if (!isActive) {
            panel.style.display = "block";
            this.classList.add("active");
        }
    });
}

var accordions2 = document.getElementsByClassName("accordion-2");
var panels2 = document.getElementsByClassName("panel-2");

for (var i = 0; i < accordions2.length; i++) {
    accordions2[i].addEventListener("click", function () {
        var panel = this.nextElementSibling;
        var isActive = panel.style.display === "block";

        for (var j = 0; j < panels2.length; j++) {
            panels2[j].style.display = "none";
            accordions2[j].classList.remove("active");
        }

        if (!isActive) {
            panel.style.display = "block";
            this.classList.add("active");
        }
    });
}

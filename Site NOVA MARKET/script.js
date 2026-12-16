const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function() {

    menu.classList.toggle("active");

    menuToggle.classList.toggle("is-open");

    const ouvert = menu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", ouvert);

});

// Fermer le menu après avoir cliqué sur un lien
const liens = menu.querySelectorAll("a");

liens.forEach(function(lien) {

    lien.addEventListener("click", function() {

        menu.classList.remove("active");

        menuToggle.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

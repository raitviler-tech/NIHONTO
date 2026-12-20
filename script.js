const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuButton.addEventListener("click", () => {

  const isOpen = navigation.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));

  menuButton.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';

});


navigation.querySelectorAll("a").forEach((link) => {

  link.addEventListener("click", () => {

    navigation.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

  });

});
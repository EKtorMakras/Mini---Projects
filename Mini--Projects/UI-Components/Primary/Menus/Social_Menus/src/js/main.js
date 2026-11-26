import VanillaTilt from "./vendor/vanillaTilt.js";
import "../css/normalize.css";
import "../sass/style.scss";

const socialColors = {
  facebook: "#1877f2",
  twitter: " #1da1f2",
  youtube: "#c4302b",
  linkedin: "#0e76a8",
  instagram: "#e95950",
};

//$ --------------- socialMenu8 --------------- $//
const socialMenu8Items = document.querySelectorAll(".socialMenu8 li");
const socialMenu8Links = document.querySelectorAll(".socialMenu8 a");
const socialMenu8Bg = document.querySelector(".socialMenu8 .bg");

function loadSocialMenu8Listeners() {
  socialMenu8Items.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      const itemName = item.dataset.text;
      const color = socialColors[itemName];
      socialMenu8Bg.style.backgroundColor = color;
    });
  });
  socialMenu8Items.forEach((item) => {
    item.addEventListener("mouseleave", () => {
      socialMenu8Bg.style.backgroundColor = "#f7fffe";
    });
  });
  socialMenu8Links.forEach((link) => {
    VanillaTilt.init(link, {
      max: 30,
      speed: 400,
      glare: true,
      "max-glare": 1,
    });
  });
}

loadSocialMenu8Listeners();
//$ --------------- End Of socialMenu8 --------------- $//

import { homePageLoad } from "./homepage.js";
import { menuPageLoad } from "./menu.js";
import { aboutPageLoad } from "./about.js";
import "./styles.css";

homePageLoad();

const menuButton = document.querySelector("#menu");
const homeButton = document.querySelector("#home");
const aboutButton = document.querySelector("#about");

menuButton.addEventListener("click", menuPageLoad);
homeButton.addEventListener("click", homePageLoad);
aboutButton.addEventListener("click", aboutPageLoad);
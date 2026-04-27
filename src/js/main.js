import { getParkData } from "./parkService.mjs";

const parkData = getParkData();

document.querySelector("title").textContent = parkData.fullName;

document.querySelector(".disclaimer a").href = parkData.url;
document.querySelector(".disclaimer a").textContent = parkData.fullName;

document.querySelector(".hero-banner img").src = parkData.images[0].url;
document.querySelector(".hero-banner img").alt = parkData.images[0].altText;

document.querySelector(".hero-banner__title").textContent = parkData.name;

document.querySelector(".hero-banner__subtitle").innerHTML = `
  <span>${parkData.designation}</span>
  <span>${parkData.states}</span>
`;

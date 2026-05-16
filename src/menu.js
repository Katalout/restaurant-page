export const menuPageLoad = function () {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const headLine = document.createElement("h1");
    headLine.textContent = "Selections";
    const par = document.createElement("p");
    par.textContent = "The food is great, no zsírra szállt por, we swear!";
    const foodItem = document.createElement("div");
    foodItem.classList.add("food");
    foodItem.textContent = "Definitely not moldy bread";

    contentDiv.appendChild(headLine);
    contentDiv.appendChild(par);
    contentDiv.appendChild(foodItem);

};
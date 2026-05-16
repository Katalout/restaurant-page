export const homePageLoad = function () {
    const contentDiv = document.querySelector("#content");
    contentDiv.innerHTML = "";

    const headLine = document.createElement("h1");
    headLine.textContent = "Welcome to the kitchen!";
    const par = document.createElement("p");
    par.textContent = "The food is great, no zsírra szállt por, we swear!";

    contentDiv.appendChild(headLine);
    contentDiv.appendChild(par);

};

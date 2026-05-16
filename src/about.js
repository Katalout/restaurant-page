export const aboutPageLoad = function () {
    const contentDiv = document.querySelector("#content");

    contentDiv.innerHTML = "";

    const headLine = document.createElement("h1");
    headLine.textContent = "Mindenki érdeklődjön!";
    const par = document.createElement("p");
    par.textContent = "Fascinating story about the restaurant..";
    const moretext = document.createElement("div");
    moretext.classList.add("text");
    moretext.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi quam mollitia quaerat sit molestias atque error veritatis delectus provident eaque natus omnis quia consectetur exercitationem, reiciendis, commodi rem! Distinctio, tenetur.";

    contentDiv.appendChild(headLine);
    contentDiv.appendChild(par);
    contentDiv.appendChild(moretext);

};
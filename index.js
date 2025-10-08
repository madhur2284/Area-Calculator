let parentel = document.getElementsByClassName("container")[0];

let childel = document.createElement("h2");
let btn = document.querySelector("button").onclick = function(event){
    event.preventDefault();
    let radius = document.querySelector("input").value;
    let area = 3.14*Number(radius)*Number(radius);
    childel.innerHTML = area;
    parentel.appendChild(childel);
};
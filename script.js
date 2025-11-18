// const date=document.getElementById("date");
// const date1=document.getElementById("date1");
// const d = new Date("2025-11-1");
// const d1 = new Date(2025,11,1,3,5,6,50);
// const d2=new Date();
// const friuts=["Banana", "Orange", "Apple", "Mango"];
// console.log(d2);
// console.log(d);
// console.log(d1);
// date.textContent=friuts;

// let text='<ul>';
// friuts.forEach(myfunction);
// text+="</ul>";

// function myfunction(value){
//     text+="<li>"+value+"</li>";
// }
// date1.innerHTML=text;

// const next=document.getElementById("next");



const img = document.getElementById("img");
const link = document.getElementById("link");
const dotsContainer = document.getElementById("dots");

let images = [
    "image.png",
    "image1.png",
    "image2.png",
    "image3.png"
];

let index = 0;
 img.src = images[index];
// Create dots
function createDots() {
    dotsContainer.innerHTML = "";
    images.forEach((_, i) => {
        let dot = document.createElement("span");
        dot.classList.add("dot");
        if (i === index) dot.classList.add("active");
        dot.onclick = () => goTo(i);
        dotsContainer.appendChild(dot);
    });
}

function updateSlider() {
    img.src = images[index];
    createDots();
}

function add() {
    if (link.value.trim() !== "") {
        images.push(link.value);
        link.value = "";
        createDots();
    }
}

function pre() {
    index = (index === 0) ? images.length - 1 : index - 1;
    updateSlider();
}

function next() {
    index = (index === images.length - 1) ? 0 : index + 1;
    updateSlider();
}

function goTo(i) {
    index = i;
    updateSlider();
}


createDots();

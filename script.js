const arr=["img1.jpeg", "img2.jpeg", "img3.jpeg", "img4.jpeg" , "img5.jpeg"]
let img= document.querySelector(".image")

let index=0;
img.src=arr[index];
const count = document.getElementById("count");
count.innerHTML = `Image no ${index + 1}`;


 function next(){
index=(index+1)%arr.length;
img.src=arr[index];
count.innerHTML = `Image no ${index + 1}`;
}  

function previous(){
index=(index-1+arr.length)%arr.length;
img.src=arr[index];
count.innerHTML = `img no ${index + 1}`;
}


 // autoslide 
let autoSlide = setInterval(next, 3000);
const slider = document.querySelector(".imageslider");
slider.addEventListener("mouseover", () => clearInterval(autoSlide));
slider.addEventListener("mouseout", () => autoSlide = setInterval(next, 3000));



const slides = document.querySelectorAll(".Slides img");
let slideindex = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded",initializeslider);

function initializeslider(){
    if (slides.length>0){
        slides[slideindex].classList.add("displaySlide");
        intervalId= setInterval(nextslide,1000);
    }


}
function showSlide(index){

    if(index>=slides.length){
        slideindex=0;
    }
    else if(index<0){
        slideindex=slides.length-1;
    }
    slides.forEach(slide=>{
        slide.classList.remove("displaySlide");
    });
    slides[slideindex].classList.add("displaySlide");
}
function prevslide(){
    clearInterval(intervalId);
    slideindex--;
    showSlide(slideindex);
}
function nextslide(){
    slideindex++;
    showSlide(slideindex);
}
let count=0;
let countDisplay=document.getElementById("count");
let incbtn=document.getElementById("increase");
let decbtn=document.getElementById("decrease");
let reset=document.getElementById("reset");
incbtn.addEventListener("click",()=>{
    count++;
    countDisplay.textContent=count;
})
decbtn.addEventListener("click",()=>{
    count--;
    countDisplay.textContent=count;
})
reset.addEventListener("click",()=>{
    count=0;
    countDisplay.textContent=count;
})


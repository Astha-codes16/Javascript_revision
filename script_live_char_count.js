let charcount=document.getElementById("count");
const input=document.getElementById("Area");
input.addEventListener("input",()=>{
    
    charcount.textContent=input.value.length;
})
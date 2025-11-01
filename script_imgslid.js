const images=[
  "img11.jpeg",
  "img12.jpeg",
  "img13.jpeg"
]
// * <div id="img_slid">
//         <img id="Imagebox" src="img11.jpeg" height="500px" width="900px" /img>
//         <br>
//         <button id="prev">Previous</button>
//         <button id="next">Next</button>
//         </div> */
        let index=0;
         const image=document.getElementById("Imagebox");
 const prev=document.getElementById("prev");
 const next=document.getElementById("next");
 next.addEventListener("click",()=>{
  index=(index+1)%images.length;
image.src=images[index];

 })
  prev.addEventListener("click",()=>{
  index=(index-1+(images.length))%images.length;
image.src=images[index];

 })





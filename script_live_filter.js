{/* <input type="text" id="seachbar" placeholder="search the person">
    <ul id="names">
        <li>Astha</li>
        <li>Pooja</li>
        <li>Rekha</li>
       
        <li>Aishu</li>
        <li>kanishka</li>
    </ul> */}

const searchbar=document.getElementById("seachbar");
const namesList=document.getElementById("names");
const names=namesList.getElementsByTagName("li");
searchbar.addEventListener("input",()=>{
    const filter=searchbar.value.toLowerCase();
    for(let i=0;i<names.length;i++)
    {
        Name=names[i].textContent.toLowerCase();
        if(Name.includes(filter))
        {
            names[i].style.display="";
        }
        else{
            names[i].style.display="none";
        }
    }
})



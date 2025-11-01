function func(){
    str=document.getElementById("Word").value;
    reversed_str=str.split(" ").reverse().join(" ");
    // isme hum .split("") se words ko split kar rhe h .join("") isme bracket ke andar jo hota 
    // wo separator hota hai that is jab join kro tab words ke beech me kya lgana hai ??
    
    document.getElementById("Output").innerHTML="The reversed sentence is "+reversed_str;}
   


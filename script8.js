function func(){
    str=document.getElementById("input").value;
    trimmed=str.trim().split(/\s+/).join(" ");
    // isme hum .split("") se words ko split kar rhe h .join("") isme bracket ke andar jo hota 
    // wo separator hota hai that is jab join kro tab words ke beech me kya lgana hai ??
    
    document.getElementById("Output").innerHTML="The trimmed sentence is "+trimmed;}
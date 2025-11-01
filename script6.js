function func(){
    str=document.getElementById("string").value.toLowerCase();
    reversed_str=str.split("").reverse().join("");
    // isme hum .split("") se words ko split kar rhe h .join("") isme bracket ke andar jo hota 
    // wo separator hota hai that is jab join kro tab words ke beech me kya lgana hai ??
    if(str==reversed_str){
    document.getElementById("Output").innerHTML="The original string is "+str+"<br>"+"The reversed string is "
    +reversed_str+"<br>"+"It is a palindrome";
}
else{
  document.getElementById("Output").innerHTML="The original string is "+str+"<br>"+"The reversed string is "
    +reversed_str+"<br>"+"It is not a palindrome";
}
}
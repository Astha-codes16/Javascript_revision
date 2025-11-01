function mul_gen(){
    let number=Number(document.getElementById("Number").value);
    
    for(let i=1;i<=10;i++)
    {
        document.getElementById("Output").innerHTML+=`${number} multiplied by ${i} is ${number*i}<br>`;
    }       
}
//ye approach bhi kaam kar rhi h par isme baar baar rendering ho rhi hai so bettter aaproach ye h
function mul_gen(){
    let number=Number(document.getElementById("Number").value);
    let output=""
    for(let i=1;i<=10;i++)
    {
        output+=`${number} multiplied by ${i} is ${number*i}<br>`;
    } 
    document.getElementById("Output").innerHTML=output;     
}
let array=[]

function Add()
{
    array.push(document.getElementById("Movie").value);
    console.log("Movie added");
}
function Delete()
{
    array=array.filter(mname=>mname!==document.getElementById("Delete").value);
    console.log("delete");
}
function final()
{
  let output=document.getElementById("Output");
  output.innerHTML=array;
  console.log("op");
}
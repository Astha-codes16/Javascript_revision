let arr=[];
let brr=[];

function add()
{
arr.push(document.getElementById("Array").value);
console.log("Value added");
}
function find_unique()
{
    brr.push(arr[0]);
    for(let i=1;i<arr.length;i++)
    {
        if(brr.indexOf(arr[i])==-1)
        {
            brr.push(arr[i]);
        }
    }
    document.getElementById("Output").innerHTML="The original array is: "+ arr+"<br>" +"The new array is: "+ brr ; 
}

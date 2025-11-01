let arr=[1,2,3,3,2,1];
let i=0;
let j=arr.length-1;
let b=-1;
while(i<j)
{
    if(arr[i]==arr[j])
    {
        i++;
        j--;
        b=1;
    }
    else{
        console.log("Not a palindrome");
        b=-1;
        break;
    
    }

}
if(b===1)
{
    console.log("It is a palindrome");
}

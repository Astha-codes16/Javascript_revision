//rotate array
let arr=[1,2,3,4,5,6];
let m=prompt("Enter the value of k");
let k=m%arr.length;
let brr=arr.slice(k);
let crr=arr.slice(0,k);
let rot=brr+","+crr;
console.log(rot);
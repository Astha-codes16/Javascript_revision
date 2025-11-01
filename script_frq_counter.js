let char="Astha"
let arr=char.toLowerCase().split("");
let freq={};//it is an object
for(let ch of arr)
{
    freq[ch]=(freq[ch]||0)+1;
}
for(let key in freq)
{
    console.log(`${key}:${freq[key]}`);
}
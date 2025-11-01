function counter(para)
{
    
    words=para.trim().split(/\s+/);
    // for(wortrd of words)
    // {
    //     count++;
    // }
    // return count;
    return words.length;
}
let ans=counter("     This is s s     a house       ");
console.log(ans);
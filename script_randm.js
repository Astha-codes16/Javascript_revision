function gen_randm(min,max)
{
    min=Math.ceil(min);//round up the min val
    max=Math.floor(max);//round down the max valmath
    // Math.random() generates a random decimal no. b/w 0(inclusive) and 1(exclusive)
    // max-min+1
    return Math.floor((max-min+1)*Math.random())+min;
}
let result=gen_randm(1,15);
console.log(result);
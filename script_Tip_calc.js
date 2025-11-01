function caltip(billamount,tip_percent)
{
    tip=(billamount*tip_percent)/100;
    total=billamount+tip;
    return {tip,total};
}
let result=caltip(500,10)
console.log(result);
//500 is the amount and 10 is the tip percentage;
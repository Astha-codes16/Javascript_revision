function converter(value,unit)
{   let result=0;
    if(unit=='F')
    {
        result=(value-32)*0.55+'C';
    }
    else{//unit 
        result=(value*1.8)+32+'F';
    }
    return result;
}
let ans=converter(500,'C');
console.log(ans);
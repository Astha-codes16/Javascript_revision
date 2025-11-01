function showReport()
{
    let student={
        name:document.getElementById("name").value,
        maths:Number(document.getElementById("maths").value),
        english:Number(document.getElementById("English").value),
        
    };
    let total=student.maths+student.english;
    let percent=(total/200)*100;
    document.getElementById("Output").innerHTML=
    "Name:"+ student.name +"<br>"+
    "Total:" + total +"/200<br>"+
    "Percent:"+percent.toFixed(2) +"%";
}
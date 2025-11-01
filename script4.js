function show_details()
{ let student={
    name:document.getElementById("name").value,
    class:Number(document.getElementById("class").value),
    id:Number(document.getElementById("id").value),
}
      output=" "
    for(key in student)
    {
        output+=`key is ${key} and value is ${student[key]}<br>`;
    }
document.getElementById("output").innerHTML=output;

}
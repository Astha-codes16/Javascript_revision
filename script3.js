function getfavmov()
{   output=" "
    let input=document.getElementById("movies").value;
    let movies=input.split(",").map(movie=>movie.trim());
    "The list of your fav movies is:"
    for(let i of movies)
        {
            output+=i+"<br>";
        } 
        document.getElementById("Output").innerHTML=
        "The list of your fav movies is"+"<br>"+
        output;
}
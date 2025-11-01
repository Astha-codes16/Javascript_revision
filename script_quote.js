async function getQuote()
{
    
     try{const response = await fetch('https://dummyjson.com/quotes/random');
     const data = await response.json();
     const quote=data.quote;
     const author=data.author;
     document.getElementById("Text").innerHTML=
     `Quote:${quote}<br>Author:${author}`;}
     catch(error)
     {
       document.getElementById("Text").innerHTML="failed to load content"; 
     }
    
    //   async function getQuote() {
    //   try {
    //     const response = await fetch('https://dummyjson.com/quotes/random');
    //     const data = await response.json();
    //     document.getElementById('quote').textContent = `"${data.quote}"`;
    //     document.getElementById('author').textContent = `— ${data.author}`;
    //   } catch (error) {
    //     document.getElementById('quote').textContent = 'Failed to load quote.';
    //     document.getElementById('author').textContent = '';
    //   }
    // }

    // function copyQuote() {
    //   const quote = document.getElementById('quote').textContent;
    //   const author = document.getElementById('author').textContent;
    //   const fullQuote = `${quote} ${author}`;
    //   navigator.clipboard.writeText(fullQuote)
    //     .then(() => alert("Quote copied to clipboard!"))
        
}



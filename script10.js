let cart=[];
let output="";
function add_item()
{   
    let item_name=document.getElementById("Item name").value;
    let price=Number(document.getElementById("Price").value);
    let quantity=Number(document.getElementById("Quantity").value);
    let item={
        item_name:item_name,
        price:price,
        quantity:quantity,
    }
    cart.push(item);
    if(cart.length===1)
    {
      output=`${cart[cart.length-1].item_name} has been added to cart`+"<br>";  
    }
    else{
        for(let j=cart.length-2;j>=0;j--)
    {
        if(cart[cart.length-1].item_name===cart[j].item_name){
output+=`${cart[cart.length-1].item_name} is already added to cart`+"<br>";
        }
        else{
            output+=`${cart[cart.length-1].item_name} is added to cart`+"<br>";
            break;
        }
    }


}
}


function total()
{   let intprice=0;
       for(let i=0;i<cart.length;i++)
    {
        intprice+=cart[i].price*cart[i].quantity;
    }
    document.getElementById("Output").innerHTML=output+"<br>"+`and the total price is ${intprice}`;
    console.log("Total");
}

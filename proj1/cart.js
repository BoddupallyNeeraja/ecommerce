let bg = document.getElementById("bg");


// ✅ FIXED FUNCTION
function getCartDetails(){
    let data = localStorage.getItem("cart"); // MUST be string key

    if(!data || data === "undefined" || data === ""){
        return [];
    }
    else{
        return JSON.parse(data);
    }
}


// ✅ get cart safely
let cart = getCartDetails();


// ✅ create product card
function createProductCard(product){
    
    let div = document.createElement("div");

    let img = document.createElement("img");
    img.src = product.image;
    div.appendChild(img);

    let h1 = document.createElement("h1");
    h1.textContent = product.title;
    div.appendChild(h1);

    let p = document.createElement("p");
    p.textContent = product.description;
    div.appendChild(p);

    let h3 = document.createElement("h3");
    h3.textContent = "Rating: " + product.rating.rate;
    div.appendChild(h3);


    // ✅ Delete button
    let button = document.createElement("button");
    button.textContent = "Delete";
    div.appendChild(button);


    button.onclick = function(){

        let index = cart.indexOf(product);

        cart.splice(index, 1);

        // ✅ ALWAYS stringify while saving
        localStorage.setItem("cart", JSON.stringify(cart));


        // refresh UI
        bg.textContent = "";

        for(let i of cart){
            createProductCard(i);
        }

        if(cart.length == 0){
            let h1 = document.createElement("h1");
            h1.textContent = "Your Cart is Empty";
            bg.appendChild(h1);
            return;
        }
    }

    bg.appendChild(div);
}



// ✅ Initial rendering
if(cart.length == 0){

    let h1 = document.createElement("h1");
    h1.textContent = "Your Cart is Empty!";
    bg.appendChild(h1);

    bg.style.display = "flex";
    bg.style.justifyContent = "center";
    bg.style.alignItems = "center";
    bg.style.height = "20vh";

}
else{

    for (let product of cart) {
        createProductCard(product);
    }

}

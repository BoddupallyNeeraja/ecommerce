let productBg = document.getElementById("product-bg");
let cartLength = document.getElementById("cart-length");

function getcartDetails() {
    let cartData = localStorage.getItem("cart");
    return cartData ? JSON.parse(cartData) : [];
}

let cart = getcartDetails();
let count = cart.length;

cartLength.textContent = "Cart(" + count + ")";


function getSingleProductInterface(product) {

    let img = document.createElement("img");
    img.src = product.image;
    productBg.appendChild(img);

    let div = document.createElement("div");
    productBg.appendChild(div);

    let h1 = document.createElement("h1");
    h1.textContent = product.title;
    div.appendChild(h1);

    let h2 = document.createElement("h2");
    h2.textContent = "Price: $" + product.price;
    div.appendChild(h2);

    let h3 = document.createElement("h3");
    h3.textContent = "Rating: " + product.rating.rate;
    div.appendChild(h3);

    let button = document.createElement("button");
    button.textContent = "Add to Cart";
    div.appendChild(button);

    button.onclick = function () {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        count++;
        cartLength.textContent = "Cart(" + count + ")";
    };
}


async function getSingleProduct() {
    try {
        let id = localStorage.getItem("productId");

        if (!id) {
            productBg.innerHTML = "<h2>No product selected</h2>";
            return;
        }

        let res = await fetch("https://fakestoreapi.com/products/" + id);
        let jsonResp = await res.json();

        getSingleProductInterface(jsonResp);
    }
    catch (error) {
        console.log(error);
    }
}

getSingleProduct();

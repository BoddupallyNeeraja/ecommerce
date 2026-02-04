
let bg=document.getElementById('product-bg');
let search=document.getElementById('search');

let cartlength=document.getElementById("cart-length");

let allProducts = []; // ✅ declare globally

function getCartDetails(){
    let data = localStorage.getItem("cart");

    if(!data || data === "undefined" || data === ""){
        return [];
    }

     try {
        return JSON.parse(data);
    }
    catch (error) {
        console.log("Invalid cart data. Resetting cart...");
        localStorage.removeItem("cart");
        return [];
    }


    // else{
    //     return JSON.parse(data);
    // }

}


 let data=getCartDetails();
cartlength.textContent="Cart("+data.length+")"

function createProductCard(products){

    bg.textContent="";


    for(let product of products){

        let a=document.createElement('a');
        a.href="singleproduct.html";
        bg.appendChild(a);

let div=document.createElement('div');
    a.appendChild(div);

    let img=document.createElement('img');
    img.src=product.image;
    div.appendChild(img);


let h1=document.createElement('h1');
h1.textContent=product.title;
div.appendChild(h1);

let p=document.createElement('p');
p.textContent=product.description;
div.appendChild(p);

let h2=document.createElement('h2');
h2.textContent="price: $" + product.price;
div.appendChild(h2);

let h3=document.createElement('h3');
h3.textContent="rating: "+product.rating.rate;
div.appendChild(h3);

div.onclick=function(){
   localStorage.setItem("productId", product.id);


}
    }
}

async function getData(){
    try{
        let res=await fetch('https://fakestoreapi.com/products');
        let jsonrResp=await res.json();
       // console.log(jsonrResp);
        allProducts=jsonrResp;
       createProductCard(jsonrResp)
       
    }
    catch(error)
    {
        console.log(error);
    }
    }

    getData();

    search.onkeyup = function(event){
    let filteredData=allProducts.filter(product=>product.title.includes(event.target.value));
bg.textContent="";
if(filteredData.length==0){
    bg.textContent="";

    let h1=document.createElement('h1');
    h1.textContent="No products found";
    bg.appendChild(h1);
    
}
else{
createProductCard(filteredData);
}
    }




//     search.onkeyup=(event)=>{
// let filteredData=[];
// for(let product of allProducts){
//     if(product.title.includes(event.target.value)){
//         filteredData.push(product);

//     }
// }
// }
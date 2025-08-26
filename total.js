const products = [
    { name: "Shampoo", price: 300 },
    { name: "Shirt", price: 700 },
    { name: "Pant", price: 1200 },
    { name: "Chiruni", price: 100 },

]
function getTotal(products) {
    let total = 0;
    for(const product of products){
        total=total+product.price;
    }
    return total;
}
const total=getTotal(products);
console.log("The total cost is :",total);
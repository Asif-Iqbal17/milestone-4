/**
 * first 100-->100
 * 101to200-->90
 * above 200-->70
*/
function layeredDiscountedTotal(quantity) {
    const first100Price = 100;
    const second100Price = 90;
    const above200 = 70;
    if (quantity <= 100) {
        const total = first100Price * quantity;
        return total;
    }
    else if (quantity <= 200) {
        const first100Price = first100Price * 100;
        const remainingQuantity = quantity - 100;
        const remainingTotal = remainingQuantity * second100Price;
        const total = remainingTotal + first100Price;
        return total;
    }
    else {
        const first100Price = 100 * first100Price;
        const second100Price = 100 * second100Price;
        const remainingQuantity = quantity - 200;
        const remainingTotal = remainingQuantity * above200;
        const total = remainingTotal + first100Price + second100Price;
        return total;
    }
}
const total = layeredDiscountedTotal(150);
console.log(total);
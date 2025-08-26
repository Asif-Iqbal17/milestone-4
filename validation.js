function multiply(num1, num2) {
    if(typeof num1!== "number" ||typeof num2!== "number" ){
        return "please give a number";
    }
    const mult = num1 * num2;
    return mult;
}
const result=multiply(5,'seven')
// console.log(result);
function name(first , last){
    if(typeof first!=='string'||typeof last!=='string' ){
        return "Please provide a number";
    }
    const full= first + " " +last;
    return full;
}
const Full=name ('Asif',6);
console.log( Full);
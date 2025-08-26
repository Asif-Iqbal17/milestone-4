const heights = [66, 68, 72, 60, 88, 65];
function getMax (numbers){
    let max=numbers[0];
    for(const num of numbers){
        if(num>max){
            max=num;
        }
    }
    return max;

}
const Max=getMax(heights);
console.log("Highes value in my array is ",Max);
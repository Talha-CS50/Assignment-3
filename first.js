/*function signature/sample */
function newPrice(currentPrice , discount ) {
// You have to write your code here

    if(
        typeof currentPrice !== "number" ||
        typeof discount !== "number" ||
        isNaN(currentPrice)|| isNaN (discount)||
        discount < 0 || discount>100
    ){
        return "Invalid";

    }else{
        let discountAmount = (currentPrice*discount)/100;
        let finalPrice = currentPrice-discountAmount;
        return finalPrice.toFixed(3);
    }

}



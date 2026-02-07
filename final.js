//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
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

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
    // Your code here
    if(typeof otp !== "string"){
        return "Invalid";
    }else if( otp.length !== 8){
        return false;
    }else if( !otp.startsWith("ph-") ){
        return false;
    }else{
        return true;
    }

}

//Problem-03: BCS Final Score Calculator
function finalScore(omr) {
    //write your code here
    if(omr.right+omr.wrong+omr.skip !==100){
        return "Invalid";
    }
    else{
        let score = omr.right*1-omr.wrong*0.5;
        return Math.round(score);
    }


}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    //write your code here
        if(!Array.isArray(array)){
        return "Invalid";
    }

    let haaCount = 0;
    let naaCount = 0;

    for(let vote of array){
        if(vote == "ha"){
            haaCount++;
        }else if(vote == "na"){
            naaCount++;
        }
    }

    if(haaCount>naaCount){
        return true;
    }else if( haaCount === naaCount){
        return "equal"
    }else{
        return false;
    }
}

//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {
    // Your code here
    if(typeof str !== "string" || str.trim() === ""){
        return "Invalid";
    }

    const words = str.split(" ");

    let longWords = words[0];
    for(let word of words){
        if(word.length > longWords.length){
            longWords = word;
        }
    }
    
    const textWithoutSpace= str.split(" ").join("");
    const token = textWithoutSpace.length;

    return{
        longwords: longWords,
        token: token
    };
}


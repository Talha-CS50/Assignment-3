/*function signature/sample */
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

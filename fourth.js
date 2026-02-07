/*function signature/sample */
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






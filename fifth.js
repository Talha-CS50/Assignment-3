/*function signature/sample */
function  analyzeText(str) {
// You have to write your code here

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

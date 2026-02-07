/*function signature/sample */
function validOtp(otp) {
// You have to write your code here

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
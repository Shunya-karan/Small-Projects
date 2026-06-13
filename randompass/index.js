function generatePassword(length,includeLowercase,includeNumber,includeUppercase,includeSymblos){
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const uppercasechars ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbls = "@#$%&*()_~';:|*/+-";

    let allowed = "";
    let password = "";

    allowed += includeLowercase ? lowercaseChars:"";
    allowed += includeUppercase ? uppercasechars:"";
    allowed += includeNumber ? numberChars:"";
    allowed += includeSymblos ? symbls:"";


    if(length <= 0){
        return "(Password Length Must Be At Least 1)";

    }
    if(allowed.length===0){
        return "Ateleast 1 set of charecters need to be selected"
    }
    for (let i = 0; i < length; i++){
        const randompaasss = Math.floor(Math.random()*allowed.length);
        password +=allowed[randompaasss];

    }



    return password;

}
function getnow(){ 
const passwordLength=10;
const includeLowercase = true;
const includeUppercase = true;
const includeNumber = true;
const includeSymblos = true;

const password= generatePassword(passwordLength,
                includeLowercase,
                includeNumber,
                includeUppercase,
                includeSymblos)

console.log("Generated Password:",password);
document.getElementById("gen").innerHTML=password;
}

// setInterval(getnow,3000)
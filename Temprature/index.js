const textbox=document.getElementById("textbox");
const Tofehranite=document.getElementById("Tofehranite");
const Tocelcius=document.getElementById("Tocelcius");
const result=document.getElementById("result");
let temp;

function convert(){

    if(Tofehranite.checked){
        temp=Number(textbox.value);
        temp=(temp*9/5)+32

        result.textContent=temp.toFixed(1)+'°F'

    } 
    else if(Tocelcius.checked){
        temp=Number(textbox.value);
        temp=(temp-32)*5/9
        result.textContent=temp.toFixed(1)+'°C'

    }
    else{
        result.textContent="Please Select a Unit"
    }

}




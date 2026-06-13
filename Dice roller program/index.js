function rollDice() {
    const numofDice = document.getElementById("numofdice").value;
    const diceresult = document.getElementById("diceresult");
    const diceimages = document.getElementById("diceimages");
    const errormessage = document.getElementById("errormessage");
    const dicetotal = document.getElementById("dicetotal");
    const values = [];
    const images = [];

    if (numofDice > 2 || numofDice<0) {
        errormessage.textContent = "Please Enter a Number Of Dice 1 Or 2";
        document.getElementById("numofdice").value = 1;
        return;
    } else {
        errormessage.textContent = "";
    }

    for (let i = 0; i < numofDice; i++) {
        let value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="dice_images/dice${value}.png" alt="Dice ${value}">`);
    }

    // const total = values.reduce((x, y) => x + y, 0);
    const total = values.reduce(sums,0);
    function sums(x,y){ 
        return x+y; 
    }
    dicetotal.textContent = `Total: ${total}`;
    diceresult.textContent = `Dice Value: ${values.join(",")}`;
    diceimages.innerHTML = images.join('');
}


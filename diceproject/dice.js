function rollDice() {
    const numofdice = document.getElementById("numofdice").value;
    const diceresult = document.getElementById("diceresult");
    const diceimage = document.getElementById("diceimage");
    const values = [];
    const images = [];

    for (let i = 0; i < numofdice; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);

        // ✅ add classes "dice summon" for styling + animation
        images.push(
            `<img src="dice_images/${value}.png" 
                  alt="Dice ${value}" 
                  class="dice summon" 
                  width="80">`
        );
    }

    diceresult.textContent = `dice: ${values.join(", ")}`;
    diceimage.innerHTML = images.join(" ");

    // ✅ re-trigger animation each roll
    const allDice = diceimage.querySelectorAll(".dice");
    allDice.forEach(die => {
        die.classList.remove("summon"); 
        void die.offsetWidth;          // trick to reflow
        die.classList.add("summon");
    });
}

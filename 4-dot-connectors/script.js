let val_c1 = 1;
let val_c2 = 1;
let val_c3 = 1;
let val_c4 = 1;
let val_c5 = 1;
let val_c6 = 1;
let val_c7 = 1;
let turn = 1;

function check(player) {
    setTimeout(() => {
        // Check vertical
        for (let i = 1; i <= 7; i++) {
            for (let j = 1; j <= 3; j++) {
                if (document.getElementById(`c${i}r${j}`).style.backgroundColor === player &&
                    document.getElementById(`c${i}r${j + 1}`).style.backgroundColor === player &&
                    document.getElementById(`c${i}r${j + 2}`).style.backgroundColor === player &&
                    document.getElementById(`c${i}r${j + 3}`).style.backgroundColor === player) {
                    alert(`${player.toUpperCase()} Wins`);
                    location.reload();
                }
            }
        }

        // Check horizontal
        for (let i = 1; i <= 6; i++) {
            for (let j = 1; j <= 4; j++) {
                if (document.getElementById(`c${j}r${i}`).style.backgroundColor === player &&
                    document.getElementById(`c${j + 1}r${i}`).style.backgroundColor === player &&
                    document.getElementById(`c${j + 2}r${i}`).style.backgroundColor === player &&
                    document.getElementById(`c${j + 3}r${i}`).style.backgroundColor === player) {
                    alert(`${player.toUpperCase()} Wins`);
                    location.reload();
                }
            }
        }

        // Check diagonal \
        for (let i = 1; i <= 4; i++) {
            for (let j = 1; j <= 3; j++) {
                if (document.getElementById(`c${i}r${j}`).style.backgroundColor === player &&
                    document.getElementById(`c${i + 1}r${j + 1}`).style.backgroundColor === player &&
                    document.getElementById(`c${i + 2}r${j + 2}`).style.backgroundColor === player &&
                    document.getElementById(`c${i + 3}r${j + 3}`).style.backgroundColor === player) {
                    alert(`${player.toUpperCase()} Wins`);
                    location.reload();
                }
            }
        }

        // Check diagonal /
        for (let i = 1; i <= 4; i++) {
            for (let j = 6; j >= 4; j--) {
                if (document.getElementById(`c${i}r${j}`).style.backgroundColor === player &&
                    document.getElementById(`c${i + 1}r${j - 1}`).style.backgroundColor === player &&
                    document.getElementById(`c${i + 2}r${j - 2}`).style.backgroundColor === player &&
                    document.getElementById(`c${i + 3}r${j - 3}`).style.backgroundColor === player) {
                    alert(`${player.toUpperCase()} Wins`);
                    location.reload();
                }
            }
        }
    }, 200);
}

document.querySelectorAll(".column").forEach((e) => {
    e.addEventListener("click", () => {
        let sum = eval(`val_${e.id}`);
        eval(`val_${e.id}++`);

        if (sum <= 6 && turn % 2 !== 0) {
            document.getElementById(`${e.id}r${sum}`).style.backgroundColor = "red";
            turn++;
            check("red");
            document.getElementById('whosturn').innerText = "Yellow's Turn";
        } else if (sum <= 6 && turn % 2 === 0) {
            document.getElementById(`${e.id}r${sum}`).style.backgroundColor = "yellow";
            turn++;
            check("yellow");
            document.getElementById('whosturn').innerText = "Red's Turn";
        }
    });
});

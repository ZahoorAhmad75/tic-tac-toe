let boxes = document.querySelectorAll(".Box");
let resetBtn = document.querySelector("#reset-button");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0; // kitni chaalen chali hain (9 hone par board bhar jata hai)
const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetGame = () => {
    turnO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((Box) => {
    Box.addEventListener("click", () => {
        console.log("box was clicked");
        if (turnO) {
            Box.innerText = "O";
            turnO = false;
        }
        else {
            Box.innerText = "X";
            turnO = true;
        }
        Box.disabled = true;
        count++;

        let isWinner = checkWinner();

        // Agar 9 chaalen ho gayin aur koi nahi jeeta to draw hai
        if (count === 9 && !isWinner) {
            gameDraw();
        }
    })
});

const disableBoxes = () => {
    for (let Box of boxes) {
        Box.disabled = true;
    }
}

const enableBoxes = () => {
    for (let Box of boxes) {
        Box.disabled = false;
        Box.innerText = "";
    }
}

const gameDraw = () => {
    msg.innerText = "Game was a Draw. Play again";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPattern) {
        let p1v = boxes[pattern[0]].innerText;
        let p2v = boxes[pattern[1]].innerText;
        let p3v = boxes[pattern[2]].innerText;
        if (p1v != "" && p2v != "" && p3v != "") {
            if (p1v === p2v && p2v === p3v) {
                console.log("Winner", p1v);
                showWinner(p1v);
                return true;
            }
        }
    }
    return false;
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

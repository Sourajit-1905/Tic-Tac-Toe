let boxes = document.querySelectorAll(".box");
let messageWinner = document.querySelector(".msg-winner");
let restartBtn = document.querySelector(".restart-btn");
let turnO = true;
let count = 0;
let won = false;
let winningCombs = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

Array.from(boxes).forEach((box) => {


    box.addEventListener("click", () => {
        if (turnO) {
            box.innerHTML = "O";
            turnO = false;
        } else {
            box.innerHTML = "X";
            turnO = true;
        }
        box.classList.add("clicked");
        box.disabled = true;
        count++;
        isWinner();
        if (count == 9 && won === false) {
            isDraw();
        }
    });
});

const isWinner = () => {
    winningCombs.forEach((comb) => {
        let pos0 = boxes[comb[0]].innerHTML;
        let pos1 = boxes[comb[1]].innerHTML;
        let pos2 = boxes[comb[2]].innerHTML;

        if (pos0 != "" && pos1 != "" && pos2 != "") {
            if (pos0 === pos1 && pos1 === pos2) {
                won = true;
                showWinner(pos0, comb);
            }
        }
    });
};

const showWinner = (winner, comb) => {
    messageWinner.innerHTML = `WINNER IS ${winner}`;
    messageWinner.classList.remove("hide");
    comb.forEach((i) => {
        boxes[i].classList.add("win-highlight");
    });
    disableButtons();
};

const disableButtons = () => {
    boxes.forEach((box) => {
        box.disabled = true;
        box.classList.add("clicked");
    });
};

const isDraw = () => {
    messageWinner.innerHTML = "DRAW";
    messageWinner.classList.remove("hide");
};

const enableButtons = () => {
    boxes.forEach((box) => {
        box.innerHTML = "";
        box.disabled = false;
        box.classList.remove("clicked","win-highlight");
    });
    messageWinner.innerHTML = "";
    messageWinner.classList.add("hide");
    count = 0;
    won = false;
    turnO = true;
};

restartBtn.addEventListener("click", () => {
    enableButtons();
});

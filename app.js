let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelectorAll("#resetbtn");
let newGameBtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");




let turno = true  //playerx, playero

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turno = true;
    enableboxes();
    msgcontainer.classList.add("hide");

};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turno === true) {     //abhi playero ki bari ya turn hai
            box.innerText = "o";  // o print karege
            turno = false;        //ise false karege mtlb ab playerx ki turn hai
        } else{
            box.innerText = "x";
            turno = true;
        }

        box.disabled = true;

        checkwinner();
});
});

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};


const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};





const showWinner = (winner) => {
    msg.innerText = `congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();

};


const checkwinner = () => {
    for(let pattern of winpatterns){

    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;   //pos0 pos1 pos2 same value hai kya check karna hai
    let pos3val = boxes[pattern[2]].innerText;


    if(pos1val != "" && pos2val !="" && pos2val !=""){
        if(pos1val === pos2val && pos2val === pos3val){
            console.log("winner", pos1val);
            showWinner(pos1val);
        }
    }



    };
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);


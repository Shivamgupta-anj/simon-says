let gameSeq = [];
let userSeq = [];
let btns = ["red", "yellow", "purple", "green"]

let started = false;
let level = 0;
let highScore = 0;


let h2 = document.querySelector("h2");

//this function will start the game after pressing any key form the keyborad
document.addEventListener("keypress", function () {
    // console.log("game is start");
    if (started == false) {
        console.log("game is started")
        started = true;

        levelup();
    }


})

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 200)
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 400)
}

function levelup() {

    userSeq = [];// iskoi krne se tum apne simon game me starting array dekr match krwana hoga yeh humesa array koi empty kr dena after pressing so we have to give color as it blink
    level++;
    h2.innerText = `level ${level}`;

    //random button choose
    let randIdx = Math.floor(Math.random() * btns.length);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randbtn);
    gameSeq.push(randColor);
    console.log(gameSeq);

    gameFlash(randbtn);
}
//checking user and game sqeuence
function checkAns(idx) {
    // console.log("current level : ",level);

    // let idx=level-1;

    if (userSeq[idx] === gameSeq[idx]) {
        // console.log("same value");
        if (userSeq.length === gameSeq.length) {
            // levelup();
            setTimeout(levelup, 1000);
        }
    } else {
        if (level > highScore) {
            highScore = level;
        }
        h2.innerHTML = `Game Over! you ended at level : <b> ${level} <b> <br> press any key to start again <br> Higest score : <b>${highScore}<b>`;
        // game wrong hone pe background color will be red for some seconds
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white"

        }, 150);
        reset();
    }
}

function btnPress() {
    // console.log("btn was pressed",this);
    // console.log(this);
    let btn = this;
    userFlash(btn);
    // getting id of user (which color is)
    userColor = btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".btn")
for (btn of allbtns) {
    btn.addEventListener("click", btnPress);
}


function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

// document.getElementById("highScore").innerText = `Highest Score: ${highScore}`;

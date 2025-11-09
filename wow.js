// var timer = 60;
// var score = 0;
// var hitrn = 0;

// function incScore() {
//     score += 10;
//     document.querySelector("#score").textContent = score;

// }

// function makeBubble() {
//     var clit = "";

//     for (var i = 1; i <= 112; i++) {
//         var ran = Math.floor(Math.random() * 10);
//         clit += `<div class="bubble">${ran}</div>`;
//     }

//     document.querySelector(".pbottom").innerHTML = clit;
//     console.log("hello");
// }

// function timerrun() {
//     var timerint = setInterval(function () {
//         if (timer > 0) {
//             timer--;
//             document.querySelector("#timerval").textContent = timer;
//         }
//         else {
//             clearInterval(timerint);
//             document.querySelector(".pbottom").innerHTML = `<h1>GAME OVER</h1>`;
//         }
//     }, 1000)
// }

// function getHit() {
//     hitrn = Math.floor(Math.random() * 10);
//     document.querySelector("#hit").textContent = hitrn;
// }

// document.querySelector(".pbottom").addEventListener("click", function (dets) {
//     var clicknum = Number(dets.target.textContent);
//     if (clicknum === hitrn) {
//         incScore();
//         makeBubble();
//         getHit();
//     }
// }


// makeBubble();
// getHit();
// timerrun();

var timer = 60  ;
var score = 0;
var hitrn = 0;

function incScore() {
    score += 10;
    document.querySelector("#score").textContent = score;
}

function makeBubble() {
    var clit = "";

    for (var i = 1; i <= 112; i++) {
        var ran = Math.floor(Math.random() * 10);
        clit += `<div class="bubble">${ran}</div>`;
    }

    document.querySelector(".pbottom").innerHTML = clit;
    console.log("hello");
}

function timerrun() {
    var timerint = setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelector("#timerval").textContent = timer;
        } else {
            clearInterval(timerint);
            // This line correctly displays GAME OVER and the final score
            document.querySelector(".pbottom").innerHTML = `<h1 class="ram">GAME OVER</h1> <h1>FINAL SCORE: </h1> ${score}`; 
        }
    }, 1000);
}

function getHit() {
    hitrn = Math.floor(Math.random() * 10);
    document.querySelector("#hit").textContent = hitrn;
}

document.querySelector(".pbottom").addEventListener("click", function (dets) {
    var clicknum = Number(dets.target.textContent);
    if (clicknum === hitrn) {
        incScore();
        makeBubble();
        getHit();
    }
});



// Initial function calls
makeBubble();
getHit();
timerrun();

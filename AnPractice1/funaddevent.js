//**const mybox = document.getElementById("mybox");
//const moveAmount = 10;
//let x = 0;
//let y = 0;


//document.addEventListener("keydown", function (event) {
//  mybox.style.backgroundColor = "tomato";
//mybox.textContent = "Clicked!";
//});

//document.addEventListener("keyup", function (event) {
//  mybox.style.backgroundColor = "lightblue";
//mybox.textContent = "I like 🍕";
//});


//document.addEventListener("keydown", event => {
//  if (event.key.startsWith("Arrow")) {
//    switch (event.key) {
//      case "ArrowUp":
//        y -= moveAmount;
//      break;
//case "ArrowDown":
//  y += moveAmount;
// break;
//case "ArrowLeft":
//  x -= moveAmount;
//break;
//case "ArrowRight":
// x += moveAmount;
//break;
//       }
// }

// mybox.style.top = `${y}px`;
// mybox.style.left = `${x}px`;
//});


//const mybox = document.getElementById("mybox");
//const mybtn = document.getElementById("mybtn");

//mybtn.addEventListener("click", function (event) {
//mybox.style.backgroundColor = "tomato";
// mybox.textContent = "Ouch🥂";
//}
//);

//mybtn.addEventListener("mouseover", event=>{
//mybox.style.backgroundColor = "yellow";
// mybox.textContent = "I like 🍟";
//});
//mybtn.addEventListener("mouseout", event=>{
// mybox.style.backgroundColor = "pink";
// mybox.textContent = "I like 🍕";
//});



const mybox = document.getElementById("mybox");
const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", event => {
    mybox.style.backgroundColor = "tomato";
    mybox.textContent = "😂";
});
document.addEventListener("keyup", event => {
    mybox.style.backgroundColor = "cyan";
    mybox.textContent = "😝";
});

document.addEventListener("keydown", event => {
    if (event.key.startsWith("Arrow")) {
        switch (event.key) {
            case "ArrowUp":
                y -= moveAmount;
                break;
            case "ArrowDown":
                y += moveAmount;
                break;
            case "ArrowLeft":
                x -= moveAmount;
                break;
            case "ArrowRight":
                x += moveAmount;
                break;
        }
    }
    mybox.style.top = `${y}px`;
    mybox.style.left = `${x}px`;
});


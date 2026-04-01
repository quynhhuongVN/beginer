var randomNumber1 = Math.floor(Math.random() * 6) + 1; //1-6 pf player 1
var randomDice = "dice" + randomNumber1 + ".png"; //dice 1 - 6 .png
var randomImage = "images/" + randomDice; //lấy source hình
console.log(randomNumber1);
//set attribute
    //đến vị trí cần chèn hình
var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomImage);

var randomNumber2 = Math.floor(Math.random() * 6) + 1; //1-6 of player 2
var randomDice2 = "dice" + randomNumber2 + ".png"; //dice 1 - 6 .png
var randomImage2 = "images/" + randomDice2; //lấy source hình
console.log(randomNumber2);
//set attribute
    //đến vị trí cần chèn hình
var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomImage2);

//If player 1 wins
if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "🚩 Play 1 Wins!";
}
else if (randomNumber2 > randomNumber1) {
  document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
}
else {
  document.querySelector("h1").innerHTML = "Draw!";
}
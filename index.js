let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = true;
let extraCard=0;

let cardsEle = document.getElementById("cards");
let sumEle = document.getElementById("sum");
let displayBJ = document.getElementById("displayBJ");

function startGame() {
  isAlive=true
  firstCard = getRandomInt(2, 11);
  secondCard = getRandomInt(2, 11);
  cards = [firstCard, secondCard];
  sum=firstCard+secondCard
  displayAndCheckBlackJack();
  
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function newCard() {
  if (hasBlackJack === false && isAlive === true) {
    extraCard = getRandomInt(2, 11);
    cards.push(extraCard);
    sum+=extraCard
    displayAndCheckBlackJack();
  }
}

function displayAndCheckBlackJack() {
   cardsEle.textContent="Cards: "
  for (let card = 0; card < cards.length; card++) {
    cardsEle.textContent+=cards[card]+" ";
  }
  let message = "";
  if (sum < 21) {
    hasBlackJack = false;
    isAlive = true;
    message = "Click on NEW CARD to draw one more card";
  } else if (sum === 21) {
    hasBlackJack = true;
    message = "You have got the BlackJack !!";
  } else if (sum > 21) {
    hasBlackJack = false;
    isAlive=false
    message = "You are out of the BlackJack !!";
  }
  displayBJ.textContent = message;
  sumEle.textContent = "Sum: " + sum;
}

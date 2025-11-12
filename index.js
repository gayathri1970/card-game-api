// 🃏 Step 1: Create variables to store deck ID and player scores
let deckId = "";             // Will hold the unique deck ID given by the API
let computerScore = 0;       // Tracks how many rounds the computer wins
let myScore = 0;             // Tracks how many rounds you win

// 🧩 Step 2: Get references to all important HTML elements
const cardsContainer = document.getElementById("cards");       // The container that shows the two cards
const newDeckBtn = document.getElementById("new-deck");        // "New Deck" button element
const drawCardBtn = document.getElementById("draw-cards");     // "Draw" button element
const Header = document.getElementById("header");              // Header to display winner message or instructions
const remaining = document.getElementById("remaining");        // Text showing how many cards are left
const computerScoreEl = document.getElementById("computer-score"); // Displays computer's score
const myScoreEl = document.getElementById("my-score");              // Displays your score

// 🟩 Step 3: Function runs when "New Deck" button is clicked
const handleClick = () => {

  // Call the API to get a new shuffled deck
  const res = fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
    .then((res) => {          // Wait for the response
      const data = res.json(); // Convert the response to JSON (this returns a promise)
      return data;             // Pass the JSON data to the next .then()
    })
    .then((data) => {
      deckId = data.deck_id;   // Store the unique deck ID returned by the API
      console.log(deckId);     // Log the deck ID to the console (so you can see it)
    });
};

// 🟦 Step 4: Add click event for "New Deck" button
newDeckBtn.addEventListener("click", handleClick);  
// When clicked, it runs handleClick(), creates a new deck, and stores its ID.

// 🟨 Step 5: Add click event for "Draw" button
drawCardBtn.addEventListener("click", () => {
  
  // First check if a deck has been created
  if (deckId) {
    // If we have a valid deck ID, fetch 2 cards from that same deck
    const res = fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
      .then((res) => {
        const data = res.json(); // Convert the response to JSON
        return data;             // Pass it to the next .then()
      })
      .then((data) => {
        // 🧾 Update the number of remaining cards
        remaining.textContent = `Remaining cards : ${data.remaining}`;
        
        // 🖼️ Display the two drawn cards on screen
        cardsContainer.children[0].innerHTML = `<img class="card" src="${data.cards[0].image}">`;
        cardsContainer.children[1].innerHTML = `<img class="card" src="${data.cards[1].image}">`;

        // 🏆 Compare both cards and decide who wins this round
        const winner = determineCardsWinner(data.cards[0], data.cards[1]);
        Header.textContent = winner; // Show the result in the header

        // 🪄 Log the data to console for debugging
        console.log(data);          // Entire response (cards + remaining count)
        console.log(data.cards[0]); // First card object
        console.log(data.cards[1]); // Second card object

        // 🟥 Check if there are no cards left in the deck
        if (data.remaining === 0) {
          drawCardBtn.disabled = true; // Disable "Draw" button (game over)
          
          // Compare final scores to declare the overall game winner
          if (computerScore > myScore) {
            Header.textContent = "computer won the game";
          } else if (myScore > computerScore) {
            Header.textContent = "you won the game";
          } else {
            Header.textContent = "it's tie";
          }
        }
      });
  } 
  // 🟧 If user hasn’t created a new deck yet
  else {
    document.getElementById("header").textContent = `click new deck button first`;
    // Shows message telling user to click "New Deck" before drawing cards
  }
});


// 🟩 Step 6: Function to compare two cards and decide who wins each round
function determineCardsWinner(card1, card2) {

  // Order of card strength (2 lowest → ACE highest)
  const valueOptions = [
    "2", "3", "4", "5", "6", "7", "8", "9",
    "JACK", "QUEEN", "KING", "ACE"
  ];

  // Find each card’s position in the ranking list
  const card1ValueIndex = valueOptions.indexOf(card1.value);
  const card2ValueIndex = valueOptions.indexOf(card2.value);

  // 🧠 Compare card strengths using their index positions
  if (card1ValueIndex > card2ValueIndex) {
    computerScore++; // Increase computer’s score
    computerScoreEl.textContent = `ComputerScore :${computerScore}`;
    return "Computer Wins"; // Show who won the round
  } 
  else if (card2ValueIndex > card1ValueIndex) {
    myScore++; // Increase your score
    myScoreEl.textContent = `MyScore :${myScore}`;
    return "You Win"; // You win this round
  } 
  else {
    return "its a tie"; // Both cards have same rank
  }
}


// Step	What happens
// 1️⃣	Click New Deck → API gives you a new deck and its deckId
// 2️⃣	Click Draw → API draws 2 cards from that deck
// 3️⃣	Your code displays both cards on screen
// 4️⃣	The determineCardsWinner() function compares them
// 5️⃣	Scores update and remaining cards count is shown
// 6️⃣	When all cards are used, game ends and final winner is displayed

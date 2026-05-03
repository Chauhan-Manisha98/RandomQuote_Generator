const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don't watch the clock; do what it does. Keep going.",
  "Success is not in what you have, but who you are.",
  "Opportunities don't happen. You create them.",
  "Push yourself, because no one else is going to do it for you.",
  "Dream it. Wish it. Do it.",
  "Great things never come from comfort zones.",
  "Success doesn’t just find you. You have to go out and get it.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Little things make big days.",
  "It's going to be hard, but hard does not mean impossible.",
  "Don’t wait for opportunity. Create it.",
  "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.",
  "Do something today that your future self will thank you for.",
  "Work hard in silence, let success make the noise.",
  "Don’t limit your challenges. Challenge your limits.",
  "Believe you can and you're halfway there.",
  "Doubt kills more dreams than failure ever will."
];

//-------------BUTTON

// const buttons = document.querySelector('button');
// buttons.addEventListener('click', (event)=>{
// const quote = document.getElementById("quotes");
    
// console.log(event.target);
// const index = Math.floor(Math.random()*quotes.length);
// quote.innerHTML = quotes[index];

// })

//setInterval

const quote = document.getElementById("quotes");

function generateQuote(){
  const index = Math.floor(Math.random() * quotes.length);
  quote.innerHTML = quotes[index];
}

//show the first quote immediately
generateQuote()

//auto change every 2 minutes
setInterval(generateQuote, 1000);


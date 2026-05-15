let water = 0;

function addWater(){

  water++;

  document.getElementById(
    "waterCount"
  ).innerText =
    water + " Glasses";
}

function addHabit(){

  let input =
    document.getElementById(
      "habitInput"
    );

  let habit = input.value;

  if(habit === ""){
    return;
  }

  let li =
    document.createElement("li");

  li.innerText = habit;

  document.getElementById(
    "habitList"
  ).appendChild(li);

  input.value = "";
}

let quotes = [

  "Small progress is still progress 🌸",

  "Discipline creates confidence ✨",

  "Take care of yourself first 💖",

  "Your future self will thank you 🌈",

  "Glow differently when you love yourself 💕"
];

function newQuote(){

  let random =
    Math.floor(
      Math.random() * quotes.length
    );

  document.getElementById(
    "quote"
  ).innerText =
    quotes[random];
}
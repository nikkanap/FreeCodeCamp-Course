console.log("Hello! I'm your coding fun fact guide!");

const botName = "testBot";
const botLocation = "testLocation"; 
const favoriteLanguage = "Java";

let introSentence = "My name is " + botName + " and I live on " + botLocation + ".";
console.log(introSentence);

let codingFact = "My favorite programming language is " + favoriteLanguage + ".";
console.log(codingFact);

codingFact = favoriteLanguage + " is currently one of the most used programming languages in the world.";
console.log(codingFact);

codingFact = "It is mostly used for creating software. " + favoriteLanguage + " is also convenient for creating CRUD and GUI applications.";
console.log(codingFact);

console.log("It was fun sharing these facts with you. Goodbye! -".concat(botName, " from ", botLocation, "."));
let lunches = [];

const addLunchToEnd = (array, str) => {
  array.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return array;
}

const addLunchToStart = (array, str) => {
  array.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return array;
}

const removeLastLunch = (array) => {
  const removed = array.pop();
  if(removed != undefined)
    console.log(`${removed} removed from the end of the lunch menu.`);
  else 
    console.log("No lunches to remove.");
  return array;
}

const removeFirstLunch = (array) => {
  const removed = array.shift();
  if(removed != undefined)
    console.log(`${removed} removed from the start of the lunch menu.`);
  else 
    console.log("No lunches to remove.");
  return array;
}

const getRandomLunch = (array) => {
  const randomIndex = Math.floor(Math.random() * (array.length - 0)) + 0;
  const value = array[randomIndex];
  if(value != undefined)
    console.log(`Randomly selected lunch: ${value}`);
  else 
    console.log("No lunches available.");
  return array;
}

const showLunchMenu = (array) => {
  if (array.length == 0)
    console.log("The menu is empty.");
  else 
    console.log(`Menu items: ${array.join(", ")}`);
}

showLunchMenu(["Pizza", "Burger", "Fries", "Salad"]);
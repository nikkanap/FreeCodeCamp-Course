let buttons = document.getElementsByClassName("favorite-icon");

for(let i = 0; i < buttons.length; i++){
  buttons[i].addEventListener("click", function(){
        if(buttons[i].classList.contains("filled")){
            console.log("bruh");
            buttons[i].classList.remove("filled");
            buttons[i].innerHTML = "&#9825;";
        } else {
            console.log("has filled class");
            buttons[i].classList.add("filled");
            buttons[i].innerHTML = "&#10084;";
        }
    });
}

function addRmClass(){
    console.log("Clicked button");
}
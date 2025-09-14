let textArea = document.getElementById("text-input");
let counter = document.getElementById("char-count");

textArea.addEventListener("input", (event) => {
  const content = textArea.value;
  if(content.length > 50){
    let maxStr = "";
    let currStr = content.split("");
    for(let i = 0; i < 50; i++){
      maxStr += currStr[i];
    }
    textArea.value = maxStr;
  } else {
    counter.textContent = `Character Count: ${content.length}/50`;  
    if(content.length == 50){
      counter.style.color = "red";
    }
  }
  
});

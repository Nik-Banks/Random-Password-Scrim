const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let displayOne = document.getElementById("display-one")
let displayTwo = document.getElementById("display-two")

function genPasswords(){
    let passwordOne = randomPassword()
    let passwordTwo = randomPassword()
    
    displayOne.textContent = passwordOne
    displayTwo.textContent = passwordTwo
}

function randomPassword(){
    let password = ""
    for(let i = 0; i < 16; i++){
        password += characters[Math.floor(Math.random() * characters.length)]
    }
    return password
}



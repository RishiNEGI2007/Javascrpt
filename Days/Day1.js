//document.getElementById("count-el").innerTe  xt=5
/*
let saveel = document.getElementById("save-el")
let welcomeEl = document.getElementById("welcome-el")
console.log(saveel)
//Interactive count button
let countEl = document.getElementById("count-el")
let clicks = 0
function increment() {
    clicks += 1
    countEl.innerText = clicks
}

function save() {
    let seq = clicks + " - "
    saveel.textContent += seq
    console.log(clicks)
    clicks = 0
    countEl.innerText = 0
}

function log() {
    let name = "Rishi"
    let greeting = "Hi,How are you doing "
    welcomeEl.innerText = greeting + name + "👋"

}
log()
*/

let nm = "Rishi"
let greeting1 = "Hi"
function prnt() {
    let ng = greeting1 + "," + nm + "!"
    console.log(ng)
}
let myPoints = 3
function add3points() {
    myPoints += 3
}

function remove1Point() {
    myPoints -= 1
}
add3points()
add3points()
add3points()
remove1Point()
remove1Point()
console.log(myPoints)

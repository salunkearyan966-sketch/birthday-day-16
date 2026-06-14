function calculateLove(){

const yourName =
document.getElementById("yourName").value.trim();

const herName =
document.getElementById("herName").value.trim();

if(yourName === "" || herName === ""){

alert("Enter both names ❤️");
return;

}

const result =
Math.floor(Math.random()*21)+80;

let count = 0;

const percentage =
document.getElementById("percentage");

const interval =
setInterval(()=>{

count++;

percentage.innerHTML =
count + "%";

if(count >= result){

clearInterval(interval);

document.getElementById("resultBox").innerHTML =
`❤️ ${yourName} + ${herName} = ${result}% Love Compatibility ❤️<br><br>
Some calculations are random, but one thing is certain:
Shree is special. 💖`;

for(let i=0;i<25;i++){

createHeart();

}

}

},30);

}

function createHeart(){

const heart =
document.createElement("div");

heart.classList.add("float");

heart.innerHTML =
["❤️","💖","💕","🌸","✨"][Math.floor(Math.random()*5)];

heart.style.left =
Math.random()*100 + "vw";

heart.style.animationDuration =
(Math.random()*3+4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},7000);

}
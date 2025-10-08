let gameSeq=[];
let userSeq=[];
let btns=["red","yellow","green", "purple"];

let started=false;
let level =0;

let h2=document.querySelector("h2");


document.addEventListener("keypress",function(){
   if(started==false){
    started=true;
    levelUp();
   }
});

function gameFlash(btn){
    btn.classList.add("btnFlash");
    setTimeout(function(){
        btn.classList.remove("btnFlash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.textContent=`Level ${level} `;

    let randidx=Math.floor(Math.random()*3);
    let randcColor=btns[randidx];
    let randBtn =document.querySelector(`.${randcColor}`); 
    gameSeq.push(randcColor);
    gameFlash(randBtn);
}
function checkAns(idx){

if (userSeq[idx]==gameSeq[idx]) {
  if(userSeq.length== gameSeq.length) {
    setTimeout(levelUp,1000);
  }  
}else{
     h2.innerHTML=`Game over ! Your Final Score was <b>${level} </b> <br> Press any key to restart the game `;
     reset();
     warning();
}
}
 function btnPress(){
    let btn = this;
    userColor=btn.getAttribute("id");
   
    userSeq.push(userColor);
    userFlash(btn);
    checkAns(userSeq.length-1 );
 }
 let allBtns = document.querySelectorAll(".btn");
 for(btn of allBtns){
    btn.addEventListener("click",btnPress);
 }
 function reset(){
    started=false;
    level=0;
    userSeq=[];
    gameSeq=[];
 }
 function warning(){
    let warning=document.querySelector("body");
    warning.classList.add("warning");
     setTimeout(function(){
        warning.classList.remove("warning");
    },250);
 }
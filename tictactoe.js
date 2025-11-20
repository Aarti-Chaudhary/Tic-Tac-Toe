let butt=document.querySelectorAll(".box");
let startbutt=document.querySelector(".firststart");
let resetbutt=document.querySelector(".reset");
let newstartbutt=document.querySelector(".newstart");
let win=document.querySelector("#mess");
let turn=true;
let start=false;
startbutt.addEventListener("click",() =>{
    start=true;
   startbutt.innerText="You Can Start";
});

butt.forEach((box) => {
  
    box.addEventListener("click", () => {
        if(box.innerText==="" && start){
        if(turn ){

 box.innerText = "X";
 box.style.fontSize = "40px";
  box.style.fontWeight = "400";
 turn=false;
 
        }
        else{
             box.innerText = "O";
             box.style.fontSize = "40px";
             box.style.fontWeight = "400";
             turn=true;
        
            //  box.style.pointerEvents = "none"
        }


    }

    checkwinner();
    }

);
});


const winpattern=[
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5], 
    [6,7,8]
]

const checkwinner=() =>{
    for(let pattern of winpattern){
       let val1=butt[pattern[0]].innerText;
       let val2=butt[pattern[1]].innerText;
       let val3=butt[pattern[2]].innerText;
       
        if( val1!="" && val2!="" && val3!="" ){
        if(val1===val2 && val2===val3){
             win.innerText="Winner is "+val1;
            win.style.visibility=`visible`;
           
             butt.forEach((b) => (b.style.pointerEvents = "none"));

           
        }
    }
    }
   
} 
const resetGame=() =>{
    butt.forEach((box) => {
    box.innerText="";
     box.style.pointerEvents = "auto";
    }
);
 win.classList.add("hide");
 win.style.visibility=`hidden`;
     startbutt.innerText="Start Game";
      start = false; 
    turn = true;
}

resetbutt.addEventListener("click",resetGame);
newstartbutt.addEventListener("click",resetGame);



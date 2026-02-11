let board=document.querySelector('.board')
let highscore=document.querySelector('#high-score')
highscore.innerHTML=localStorage.getItem('highscore')
let hs=+(localStorage.getItem('highscore')); //NEW CONCEPT
let score=document.querySelector('#score');
let s=0;

let blockheight=30;
let blockwidth=30;

let time=document.querySelector("#time");
let seconds=0;
let min=0;
let timer=setInterval(function(){
    if(seconds==60){
        seconds=0;
        min++;
    }
    time.innerHTML=`${min}:${seconds}`
    seconds++;
},1000)



let col=Math.floor(board.clientWidth/blockwidth);
let row=Math.floor(board.clientHeight/blockheight);
let blocks=[];
let snake=[{x:1,y:3}]

//add blocks 
for(let i=0;i<row;i++){
    for(let j=0;j<col;j++){
        const block=document.createElement('div');
        block.classList.add(`block`)
        board.appendChild(block)
        blocks[`${i}-${j}`]=block;
    }
}


//show snake
function render(){  
snake.forEach(segment=>{
    blocks[`${segment.x}-${segment.y}`].classList.add('fill');
})
}


let direction="right";
let nextdirection='right';
//set direction with eventlistener
document.addEventListener('keydown',function(dets){
    if('a'===dets.key && direction!='right'){
        nextdirection='left'
    }else if('s'===dets.key && direction!='top'){
        nextdirection='down'
    }else if('d'===dets.key && direction!="left"){
        nextdirection='right'
    }else if('w'===dets.key && direction!='down'){
        nextdirection='top'
    }
})


let food=generate();
// set new direction 
let t=setInterval(() => {
    direction=nextdirection;
    try {
        let head=null;
        if(direction=='right'){
            head={x:snake[0].x,y:snake[0].y+1}
        }else if(direction=='left'){
            head={x:snake[0].x,y:snake[0].y-1}
        }
        else if(direction=='down'){
            head={x:snake[0].x+1,y:snake[0].y}
        }
        else if(direction=='top'){
            head={x:snake[0].x-1,y:snake[0].y}
        }
        snake.forEach(segment=>{
            blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
        })


        if(head.x ==food.r && head.y ==food.c){
            blocks[`${food.r}-${food.c}`].classList.remove('food')
            food=generate();
            s++;
            score.innerHTML=s;
        }else{
            snake.pop()
        }
        
        snake.unshift(head)
        render()
    } catch (error) {
        calculate(s)
       clearInterval(t);
       clearInterval(timer);

       alert("game over ");
        location.reload(); // new concept
    }
    }, 300);

//food generator
    function generate(){
        let c=Math.floor(Math.random()*col)
        let r=Math.floor(Math.random()*row)
        blocks[`${r}-${c}`].classList.add('food')
        return {c,r}

    }

    function calculate(s){
        localStorage.setItem("highscore",hs>s?hs:s); //NEW CONCEPT
    }

    
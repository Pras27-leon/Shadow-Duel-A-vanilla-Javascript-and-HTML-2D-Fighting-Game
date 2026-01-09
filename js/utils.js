function rectangularCollision({//This function checks if two rectangles (like your characters) overlap. If they do, a collision is detected
    rectangle1,
    rectangle2
}) {
    let x = (
        (rectangle1.attackBox.position.x + rectangle1.attackBox.width) >= rectangle2.position.x//It checks if the right side of rectangle1 (player’s attack box) is touching or has passed the left side of rectangle2 (enemy’s body).
        && rectangle1.attackBox.position.x <= (rectangle2.position.x + rectangle2.width)//This checks if the left side of rectangle1 is touching or has passed the right side of rectangle2.
        && (rectangle1.attackBox.position.y + rectangle1.attackBox.height) >= rectangle2.position.y// This line checks if the bottom edge of rectangle1 is touching or below the top edge of rectangle2
        && rectangle1.attackBox.position.y <= (rectangle2.position.y + rectangle2.height)// This checks if the top edge of rectangle1 is touching or above the bottom edge of rectangle2.
    )
    return x;
}
function determineWinner({player,enemy,timerId}){
    clearTimeout(timerId)
    document.querySelector('#displayText').style.display='flex';
    if(player.health===enemy.health){
        document.querySelector('#displayText').innerHTML='Tie';
       
    }
        else if( player.health>enemy.health){
            document.querySelector('#displayText').innerHTML='Player 1 Wins!';
        }
    else if( enemy.health>player.health){
        document.querySelector('#displayText').innerHTML='Enemy Wins!';
}
}
let timer =60;
let timerId
function decreaseTimer(){
    
    
    if(timer>0){
        timerId=setTimeout(decreaseTimer, 1000)


        timer--;
        document.querySelector('#timer').innerHTML=timer;
    }
    if(timer===0){
       
        determineWinner({player,enemy,timerId});
    

}
}
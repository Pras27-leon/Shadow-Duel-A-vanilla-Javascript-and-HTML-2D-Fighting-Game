const canvas=document.querySelector('canvas');//grabbing canvas from index.html
const c=canvas.getContext('2d');//this allows to render context and draw func
//The context allows you to draw shapes, text, images, and other objects on the canvas
//The canvas is like a drawing board, and c is the pen that lets you draw things.
canvas.width=1024;
canvas.height=576;

c.fillRect(0, 0,canvas.width,canvas.height);//x and y coor//draw a filled rectangle on a canvas
//ctx.fillRect(x, y, width, height);//this is for setting the black bg, in canvas height and width
const gravity=0.7;
const background=new Sprite({
    position:{
        x:0,
        y:0

    },
    imageSrc:'./img/background.png'

})
//falling effect, adds to their vertical velocity//When a character’s y position is greater than the canvas height, gravity stops them from falling through.
const shop=new Sprite({
    position:{
        x:610,
        y:128

    },
    imageSrc:'./img/shop.png',
    scale:2.75,
    framesMax:6//to crop out the 1/6th of pic

})
const player=new Fighter({
    position:{
    x: 0,
    y: 0
},
velocity:{
    x:0,
    y:10
},
color:'red',
offset:{
    x:0,
    y:0
},
imageSrc:'./img/samuraiMack/Idle.png',
framesMax:8,//cause there are 8 frames for samurai
scale:2.5,
offset:{
    x:215,
    y:157
},
sprites:{
    idle:{
        imageSrc:'./img/samuraiMack/Idle.png',
        framesMax:8
    },
    run:{
        imageSrc:'./img/samuraiMack/Run.png',
        framesMax:8,
       
    },
    jump:{
        imageSrc:'./img/samuraiMack/Jump.png',
        framesMax:2,
        
    },
    fall:{
        imageSrc:'./img/samuraiMack/Fall.png',
        framesMax:2,
        
    },
    attack1:{
        imageSrc:'./img/samuraiMack/Attack1.png',
        framesMax:6,
        
    },
    takeHit:{
        imageSrc: './img/samuraiMack/Take Hit - white silhouette.png',
        framesMax:4
    },
    death:{
        imageSrc: './img/samuraiMack/Death.png',
        framesMax:6

    }

},
attackBox:{//this is to figure out the coorect position to slay the other sprite
    offset:{
        x:100,
        y:50
    },
    width: 160,
    height:50

}
});
const enemy=new Fighter({
    position:{
    x: 400,
    y: 100
},
velocity:{
    x:0,
    y:0
},
color:'blue',
offset:{
    x:-50,
    y:0
},
imageSrc:'./img/kenji/Idle.png',
framesMax:4,//cause there are 4 frames for kenji
scale:2.5,
offset:{
    x:215,
    y:167//place where the sprite stands
},
sprites:{
    idle:{
        imageSrc:'./img/kenji/Idle.png',
        framesMax:4//four frames total
    },
    run:{
        imageSrc:'./img/kenji/Run.png',
        framesMax:8,//8
       
    },
    jump:{
        imageSrc:'./img/kenji/Jump.png',
        framesMax:2,
        
    },
    fall:{
        imageSrc:'./img/kenji/Fall.png',
        framesMax:2,
        
    },
    attack1:{
        imageSrc:'./img/kenji/Attack1.png',
        framesMax:4,
        
    },takeHit:{
        imageSrc: './img/kenji/Take hit.png',
        framesMax:3
    },
    death:{
        imageSrc: './img/kenji/Death.png',
        framesMax:7

    }
    

},
attackBox:{
    offset:{
        x:-170,
        y:50
    },
    width: 170,
    height: 50

}
});
enemy.draw();
console.log(player);

const keys={
    a:{
        pressed: false

    },
    d:{
        pressed: false

    },
    ArrowRight:{
        pressed: false

    },
    ArrowLeft:{
        pressed: false

    },


    

}

decreaseTimer();

function animate(){//keeps redrawing the sprites and adds velocity to it
    window.requestAnimationFrame(animate);//it keeps calling itslef
    c.fillStyle='black'//now they go away from the screen while the bg is black
    c.fillRect(0,0,canvas.width,canvas.height);//clear that rectangle//This method erases the pixels within the specified rectangle, effectively making that area transparent
    //this also keeps redrawing the black bg so the recs dont fall off
    background.update()
    shop.update()
    c.fillStyle='rgba(255,255,255,0.1)'//for the white overlay in the bg to contrast the player sprites and the bg
    c.fillRect(0,0,canvas.width,canvas.height)
    player.update()
    enemy.update()//keeps drawing on the canvas resulting on a dynamic animation
    player.velocity.x=0;
    enemy.velocity.x=0;
    //Player movement
   
    //idle if no key is pressed
    if(keys.a.pressed && player.lastKey==='a' ){
        player.velocity.x=-5
        player.switchSprite('run')//run if a is pressed
    }
    else if(keys.d.pressed && player.lastKey==='d') {
        player.velocity.x=5
        player.switchSprite('run')
    }
    else{
        player.switchSprite('idle')
    }
    //jumping
    if(player.velocity.y<0){
        player.switchSprite('jump')//this is to 
    }
    else if(player.velocity.y>0){
        player.switchSprite('fall')
    }
    
    //enemy movement
    if(keys.ArrowLeft.pressed && enemy.lastKey==='ArrowLeft' ){
        enemy.velocity.x=-5
        enemy.switchSprite('run')
    }
    else if(keys.ArrowRight.pressed && enemy.lastKey==='ArrowRight') {
        enemy.velocity.x=5
        enemy.switchSprite('run')
    }
    else{
        enemy.switchSprite('idle')

    }
     //jumping
     if(enemy.velocity.y<0){
        enemy.switchSprite('jump')//this is to 
    }
    else if(enemy.velocity.y>0){
        enemy.switchSprite('fall')
    }
    //detect collision
    if(rectangularCollision({
        rectangle1:player,
        rectangle2: enemy

    })&&
    
        player.isAttacking &&
         player.framesCurrent === 4 //this is for the healthbar where during the 4th frame of attck, the healthbar gets decreased cause it was getting decreased on the first frame itself
    ){  enemy.takeHit()
        player.isAttacking= false
        


       // document.querySelector('#enemyHealth').style.width = enemy.health + '%'
        gsap.to('#enemyHealth',{//for smooth animation to decrease the health
            width:enemy.health+'%'
        })
        //this is to check if the top of player hits the body of enemy 
       // console.log('go')
    }
    //if player misses
    if(player.isAttacking && player.framesCurrent===4){
        player.isAttacking=false
    }
    if (rectangularCollision({
        rectangle1: enemy,
        rectangle2: player

    }) && enemy.isAttacking &&
    player.framesCurrent === 2 )//this to decrease the bar during the second frame 
    
    {   player.takeHit()//this is where our player reacts when he gets hit
        enemy.isAttacking= false
        
        //document.querySelector('#playerHealth').style.width = player.health + '%'
        gsap.to('#playerHealth',{//for smooth animation to decrease the health
            width:player.health+'%'
        })
        if(enemy.isAttacking && enemy.framesCurrent===2){
            enemy.isAttacking=false
        }
        //this is to check if the top of player hits the body of enemy 
       // console.log('enemy attack successful')
    }
    //end game based on health
    if(enemy.health<=0||player.health<=0){
        determineWinner({player,enemy,timerId})

    }
}
animate();// The animation loop (animate()) is what keeps the game alive. It’s like a heart that keeps beating, drawing each frame over and over, so you see smooth movement

window.addEventListener('keydown', (event) =>{//this is when player moves one pixel when the key is pressed
    if(!player.dead){//this is to prevent the fighter from moving even after they die

    
    switch(event.key){
        case 'd':
            keys.d.pressed=true;
            player.lastKey='d'//go right
            break;
        case 'a':
            keys.a.pressed=true;
            player.lastKey='a'//go left
            break;
        case 'w':
            player.velocity.y=-20;
            break;
        case ' ': 
            player.attack()
            break
       
    }
}
if(!enemy.dead){//keys can be pressed iff the fighter is not dead
    switch(event.key){
        case 'ArrowRight':
            keys.ArrowRight.pressed=true;
            enemy.lastKey='ArrowRight'
            
            break;
    case 'ArrowLeft':
            keys.ArrowLeft.pressed=true;
            enemy.lastKey='ArrowLeft'
            
            break;
    case 'ArrowUp':
            enemy.velocity.y=-20;
            break;
    case 'ArrowDown':
            enemy.attack()
            break;
    }
}
    
})
window.addEventListener('keyup', (event) =>{//this is for player to stop moving, velocity sideways is zero
    switch(event.key){
        case 'd':
            keys.d.pressed=false;
            break;
        case 'a':
            keys.a.pressed=false;
            break;
       
       
            
    }
    //These are the enemy keys
    switch(event.key){
        case 'ArrowRight':
            keys.ArrowRight.pressed=false;
            break;
        case 'ArrowLeft':
            keys.ArrowLeft.pressed=false;
            break;
       
    }
   
})
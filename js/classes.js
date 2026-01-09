class Sprite//A class is like a cookie cutter—you can create as many cookies (characters) as you want using the same mold.
{//to create the player and enemy
    constructor({position,imageSrc,scale=1,framesMax=1,offset={x:0,y:0}}){//curly braces to not mess up the order of parameters
        this.position=position;
        this.width=50
        this.height=150
        this.image=new Image()//creates new html image element
        this.image.src=imageSrc
        this.scale=scale
        this.framesMax=framesMax;// for the bg to be always be 1
        this.framesCurrent=0//to shift the frame
        this.framesElapsed=0;//how many frames have we elapsed over
        this.framesHold=5//how many frames before we change to the start//so we change every 10 frames
        //assigns the position of the indiv sprite we are creating
        //basically, when new sprite is called, the x and y are sent to class and as position of current rec and that position is alloted to this.position and it can be used in any method inside class
        this.offset=offset

    }
    draw(){
        c.drawImage(
            this.image,
            this.framesCurrent*(this.image.width/this.framesMax),
            0,
            this.image.width/this.framesMax,//this is to crop the image that is repeated 6 times to give diff frames
            this.image.height,
            this.position.x-this.offset.x,
            this.position.y-this.offset.y,
            (this.image.width/this.framesMax)*this.scale,
            this.image.height*this.scale
        )
      
    }
    animateFrames(){
        this.framesElapsed++
        if(this.framesElapsed%this.framesHold===0){

        
            if(this.framesCurrent<this.framesMax-1){
                this.framesCurrent++ //to keep adding on the crops until it reaches max
    
            }
            else{
                this.framesCurrent=0;//goes back to the first crop
            }
        }
    }
    
    update(){
        this.draw()
        this.animateFrames()
        
       
    }
    
}
class Fighter extends Sprite//A class is like a cookie cutter—you can create as many cookies (characters) as you want using the same mold.
{//to create the player and enemy
    constructor({position,velocity,color='red'
        ,imageSrc,scale=1,framesMax=1,offset={x:0,y:0},
    sprites,attackBox={offset:{},width:undefined,height:undefined}}){
            //curly braces to not mess up the order of parameters
        super({
            position,
            imageSrc,
            scale,
            framesMax,
            offset
        })
        this.position=position;
        this.velocity=velocity;
        this.width=50
        this.height=150
        this.lastKey
        this.attackBox={//!!!the attackBox is a special area AROUND the sprite used to detect when an attack happens
            position:{
            x: this.position.x,
            y: this.position.y},
        //it keeps following the player and updates the checkbox
        offset: attackBox.offset,
            width:attackBox.width,
            height:attackBox.height
        }
        this.color=color
        this.isAttacking 
        this.health=100
        this.framesCurrent=0//to shift the frame
        this.framesElapsed=0;//how many frames have we elapsed over
        this.framesHold=5
        this.sprites=sprites
        this.dead=false
        for(const sprite in this.sprites){//sprite is the key for looping over the sprites object
            sprites[sprite].image=new Image()// this is to switch back and forth two diff js images. like if player runs, switch to run.png, or if player stops then idle.png
            sprites[sprite].image.src=sprites[sprite].imageSrc

        }
        console.log(this.sprites);
        //assigns the position of the indiv sprite we are creating
        //basically, when new sprite is called, the x and y are sent to class and as position of current rec and that position is alloted to this.position and it can be used in any method inside class

    }
  
    update(){
        this.draw()
        if(this.dead!=true)
        this.animateFrames()
        //attackboxes
        this.attackBox.position.x=this.position.x + this.attackBox.offset.x
        this.attackBox.position.y=this.position.y +  this.attackBox.offset.y
            //draw the attack box this is where we drew them
      //  c.fillRect(this.attackBox.position.x,this.attackBox.position.y,this.attackBox.width,this.attackBox.height)
        this.position.x+=this.velocity.x;
       
        this.position.y+=this.velocity.y;
        //gravity function
        if(this.position.y+this.height+this.velocity.y>=canvas.height-96){//this is cause we compare the canvas height and the velocity of object falling. if its greater then it doesnt fall
            this.velocity.y=0;
            //if the sprite has hit the canvas bottom then velocity is zero else the velocity keeps increasing
            this.position.y=330//because the position mentioned in the console is 330
        }else this.velocity.y+=gravity
        //vel keeps increasing by its gravity
        

    }

    attack(){
        this.switchSprite('attack1')
        this.isAttacking=true
        
    }
    takeHit(){
        
        this.health-=20;
        if(this.health<=0){//always check if player is dead, then go to death animation
            this.switchSprite('death')
            //this.dead=true
        }
        else this.switchSprite('takeHit')

    }

    switchSprite(sprite){
        if(this.image===this.sprites.death.image){
            
            if(this.framesCurrent===this.sprites.death.framesMax-1) 
                this.dead=true;
            return
}

            
        //overriding all other animations with the attack animation
        if(this.image===this.sprites.attack1.image && 
            this.framesCurrent<this.sprites.attack1.framesMax-1) return 
            //override when fighter takes hit
            if(this.image===this.sprites.takeHit.image&&
                this.framesCurrent<this.sprites.takeHit.framesMax-1)return
        switch(sprite){
            case 'idle':
                if(this.image!==this.sprites.idle.image){
                    this.image=this.sprites.idle.image
                this.framesMax=this.sprites.idle.framesMax
            this.framesCurrent=0}
                break;
            case 'run':
                if(this.image!==this.sprites.run.image){
                this.image=this.sprites.run.image
                this.framesMax=this.sprites.run.framesMax
            this.framesCurrent=0}
                
                break;
            case 'jump':
                if(this.image!==this.sprites.jump.image){
                this.image=this.sprites.jump.image
                this.framesMax=this.sprites.jump.framesMax
            this.framesCurrent=0}
                break;
            case 'fall':
                    if(this.image!==this.sprites.fall.image){
                    this.image=this.sprites.fall.image
                    this.framesMax=this.sprites.fall.framesMax
                this.framesCurrent=0}
                    break;
            case 'attack1':
                if(this.image!==this.sprites.attack1.image){
                    this.image=this.sprites.attack1.image
                    this.framesMax=this.sprites.attack1.framesMax
                    this.framesCurrent=0}
                    break;
            case 'takeHit':
                if(this.image!==this.sprites.takeHit.image){
                    this.image=this.sprites.takeHit.image
                    this.framesMax=this.sprites.takeHit.framesMax
                    this.framesCurrent=0}
                    break;
             case 'death':
                if(this.image!==this.sprites.death.image){
                    this.image=this.sprites.death.image
                    this.framesMax=this.sprites.death.framesMax
                    this.framesCurrent=0}
                    break;


        }
    }
}
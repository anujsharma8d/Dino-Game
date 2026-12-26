const container = document.getElementById("container")
const outercontainer = document.getElementById("outercontainer")
const start = document.getElementById("start")
const dino = document.getElementById("dino")
const counter = document.getElementById("counter")

dino.addEventListener("animationend", (event) => {
    if (event.animationName === "jump") {
        dino.classList.remove("jump");
    }
});

var collision = false
var jump = true
var highscore = 0;
var count = 0
const hs = document.createElement("div")
hs.classList.add("highscore")
outercontainer.appendChild(hs)

function generateObstacle() {
    if(collision){
        return 
    }
    const obs = document.createElement("div");

    const img = document.createElement("img");
    
    img.src = "./assets/cactus.png";
    img.alt = "Cactus";
    obs.appendChild(img);
    
    obs.classList.add("obstacle");
    

    container.appendChild(obs);
    
    obs.addEventListener("animationend", () => {
        obs.remove();
    });
    
    const time = Math.random() * 1000+1000;
    
    if(collision===false){
        setTimeout(generateObstacle, time);
    }
}

function checkCollision() {
    if(collision){
        return 
    }
    const a = dino.getBoundingClientRect()
    const obstacles = document.querySelectorAll(".obstacle")
    
    for(const obs of obstacles){
        const b = obs.getBoundingClientRect()
        if(a.right>=b.left+15 && a.bottom>=b.top){
            const gameOver = document.createElement("div");
            const restart = document.createElement("div");
            gameOver.textContent = "GAME OVER"
            const resimg = document.createElement("img");
            
            resimg.src = "./assets/restart.png";
            resimg.alt = "Restart";
            resimg.classList.add("resimg")
            restart.appendChild(resimg);
            restart.id = "restart"
            container.appendChild(gameOver)
            gameOver.classList.add("gameover")
            gameOver.append(restart)
            collision = true

            document.querySelectorAll(".obstacle").forEach((obs) => {
                obs.style.animationPlayState = "paused";
            });
            const dinoimg = document.getElementById("dinoimg");
            dinoimg.remove();
            const img = document.createElement("img");
            
            img.src = "./assets/dino.png";
            img.alt = "Dino Running";
            img.id = "dinoimg"
            dino.appendChild(img);   
            restart.addEventListener("click",()=>{
                            restartGame()
                        })
            jump = false;
            highscore = Math.max(highscore,count)+1
            hs.innerText = "HI " + highscore
            break        
        }
    }
    if(!collision) {
        requestAnimationFrame(checkCollision);
    }
}

function restartGame(){
    console.log("Restart")
    collision = false
    document.querySelectorAll(".obstacle").forEach((obs) => {
        obs.remove();
    });
    document.querySelector(".gameover").remove();
    const dinoimg = document.getElementById("dinoimg");
    dinoimg.src = "./assets/dino.gif";
    jump = true
    startGame()
}


if(jump){
        document.addEventListener("keydown",(event)=>{
            if(event.key===" " &&  !dino.classList.contains("jump") && !collision){
                dino.classList.add("jump")
            }
        })
    }

function startGame(){
    count = 0;
    let timer = setInterval(() => {
        count++;
        counter.innerHTML=count
        if(collision){
            clearInterval(timer)
        }
    }, 153);
    start.remove()
    generateObstacle();
    checkCollision()
}


start.addEventListener("click",()=>{
    const dinoimg = document.getElementById("dinoimg")
    dinoimg.remove();
    const img = document.createElement("img");
    
    img.src = "./assets/dino.gif";
    img.alt = "Dino Running";
    img.id = "dinoimg"
    dino.appendChild(img);
    startGame()
})


let minY = 0;
const hero = document.querySelector(".hero");
let y = hero.offsetTop;
let maxY = hero.offsetTop;
let offset=6;
let isSpacePressed=false;

document.addEventListener("keydown",(e)=>{
    if (e.code==="Space") {
        isSpacePressed = true;
    }
});

document.addEventListener("keyup",(e)=>{
    if(e.code ==="Space"){
        isSpacePressed = false;
    }
});

function update(){
    if (isSpacePressed && y- offset >=minY){
        y -= offset;
    }
    else if (!isSpacePressed && y + offset <=maxY)
    {
        y += offset;
    }
    hero.style.top = `${y}px`;
    requestAnimationFrame(update);
}

update();

const game = document.querySelector(".game-rac");
const speed = 6;

const shapes = [
    [30, 30], 
    [20, 55], 
    [70, 25], 
    [45, 45], 
];

function createObstacle() {
    const [width, height] = shapes[Math.floor(Math.random() * shapes.length)];
    const el = document.createElement("div");
    el.className = "obstical";
    el.style.width = `${width}px`;
    el.style.height = `${height}px`;
    let x = game.clientWidth;
    el.style.left = `${x}px`;
    game.appendChild(el);

    function move() {
        x -= speed;
        el.style.left = `${x}px`;
        if (x + width > 0) {
            requestAnimationFrame(move);
        } else {
            el.remove();
        }
    }
    move();

    setTimeout(createObstacle, 1000 + Math.random() * 1500);
}

createObstacle();
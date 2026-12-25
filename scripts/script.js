let minY = 0;
const hero = document.querySelector(".hero");
let y = hero.offsetTop;
let maxY = hero.offsetTop;
let offset=6;
let isSpacePressed=false;
let isGameOver=false;
let score=0;
const scoreEl = document.querySelector(".score");

document.addEventListener("keydown",(e)=>{
    if (e.code==="Space") {
        isSpacePressed = true;
        if (isGameOver && !e.repeat) location.reload();
    }
});

document.addEventListener("keyup",(e)=>{
    if(e.code ==="Space"){
        isSpacePressed = false;
    }
});

function update(){
    if (isGameOver) return;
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
        if (isGameOver) return;
        x -= speed;
        el.style.left = `${x}px`;
        if (isHit(el)) {
            isGameOver = true;
            game.classList.add("game-over");
            scoreEl.textContent = `Игра окончена. Счет: ${score} сек. Нажмите пробел`;
            return;
        }
        if (x + width > 0) {
            requestAnimationFrame(move);
        } else {
            el.remove();
        }
    }
    move();

}

// новые препятствия не создаются, пока вкладка скрыта, чтобы они не слипались
function spawn() {
    if (isGameOver) return;
    if (!document.hidden) createObstacle();
    setTimeout(spawn, 1000 + Math.random() * 1500);
}

function isHit(el) {
    const a = hero.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return a.left < b.right && a.right > b.left &&
           a.top < b.bottom && a.bottom > b.top;
}

spawn();

// счет: сколько секунд продержались без столкновения
setInterval(() => {
    if (isGameOver || document.hidden) return;
    score++;
    scoreEl.textContent = `Счет: ${score} сек`;
}, 1000);
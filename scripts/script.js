const game = document.querySelector(".game-rac");
const hero = document.querySelector(".hero");

const GROUND = 45;     // высота земли от низа поля, px
const SPEED = 360;     // скорость препятствий, px в секунду
const JUMP = 650;      // начальная скорость прыжка
const GRAVITY = 2200;

const shapes = [
    [30, 30],
    [20, 55],
    [70, 25],
    [45, 45],
];

let obstacles = [];
let height = 0;        // высота героя над землей
let velocity = 0;
let distance = 0;      // пройденный путь (для фона)
let nextGap = 0;       // сколько пикселей до следующего препятствия
let lastTime = null;
let isGameOver = false;
let deathTime = 0;
let isSpacePressed = false;

document.addEventListener("keydown", (e) => {
    if (e.code !== "Space") return;
    e.preventDefault(); // чтобы страница не прокручивалась
    isSpacePressed = true;

    // перезапуск: новое нажатие не раньше чем через 0.4 с после смерти
    if (isGameOver && !e.repeat && performance.now() - deathTime > 400) {
        restart();
    }
});

document.addEventListener("keyup", (e) => {
    if (e.code === "Space") isSpacePressed = false;
});

// если окно потеряло фокус, пробел не должен "залипнуть"
window.addEventListener("blur", () => isSpacePressed = false);

function createObstacle() {
    const [width, h] = shapes[Math.floor(Math.random() * shapes.length)];
    const el = document.createElement("div");
    el.className = "obstical";
    el.style.width = `${width}px`;
    el.style.height = `${h}px`;
    const x = game.clientWidth;
    el.style.left = `${x}px`;
    game.appendChild(el);
    obstacles.push({ el, x, width, height: h });
}

function isHit(o) {
    const pad = 3; // небольшое прощение при касании краем
    const left = hero.offsetLeft;
    const right = left + hero.offsetWidth;
    return o.x + pad < right &&
           o.x + o.width - pad > left &&
           height + pad < o.height;
}

function restart() {
    obstacles.forEach((o) => o.el.remove());
    obstacles = [];
    height = 0;
    velocity = 0;
    nextGap = 0;
    lastTime = null;
    isGameOver = false;
    hero.style.bottom = `${GROUND}px`;
    game.classList.remove("game-over");
    requestAnimationFrame(update);
}

function update(time) {
    // время кадра: скорость одинакова на 60 и 144 Гц
    const dt = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, 0.03);
    lastTime = time;

    // прыжок только с земли
    if (isSpacePressed && height === 0) velocity = JUMP;
    velocity -= GRAVITY * dt;
    height = Math.max(0, height + velocity * dt);
    if (height === 0) velocity = 0;
    hero.style.bottom = `${GROUND + height}px`;

    const step = SPEED * dt;
    distance += step;
    game.style.backgroundPositionX = `${-distance}px`;

    // новое препятствие появляется по расстоянию, а не по таймеру
    nextGap -= step;
    if (nextGap <= 0) {
        createObstacle();
        nextGap = 360 + Math.random() * 450;
    }

    for (const o of obstacles) {
        o.x -= step;
        o.el.style.left = `${o.x}px`;
        if (isHit(o)) isGameOver = true;
        if (o.x + o.width < 0) o.el.remove();
    }
    obstacles = obstacles.filter((o) => o.x + o.width >= 0);

    if (isGameOver) {
        deathTime = performance.now();
        game.classList.add("game-over");
        return; // цикл останавливается
    }
    requestAnimationFrame(update);
}

requestAnimationFrame(update);
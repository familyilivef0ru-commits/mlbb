const heroes = ["Aamon","Akai","Aldous","Alice","Alpha","Alucard","Angela","Argus","Arlott",
"Atlas","Aulus","Aurora","Badang","Balmond","Bane","Barats","Baxia","Beatrix","Belerick",
"Benedetta","Brody","Bruno","Carmilla","Cecilion","Chang'e","Chip","Chou","Cici",
"Claude","Clint","Cyclops","Diggie","Dyrroth","Edith","Esmeralda","Estes","Eudora",
"Fanny","Faramis","Floryn","Franco","Fredrinn","Freya","Gatotkaca","Gloo","Gord",
"Granger","Grock","Guinevere","Gusion","Hanabi","Hanzo","Harith","Harley",
"Hayabusa","Helcurt","Hilda","Hylos","Irithel","Ixia","Jawhead","Johnson","Joy",
"Julian","Kadita","Kagura","Kaja","Kalea","Karina","Karrie","Khaleed","Khufra",
"Kimmy","Lancelot","Lapu-Lapu","Layla","Leomord","Lesley","Ling","Lolita","Lukas",
"Lunox","Luo Yi","Lylia","Martis","Masha","Mathilda","Melissa","Minotaur","Minsitthar",
"Miya","Moskov","Nana","Natalia","Natan","Nolan","Novaria","Odette","Paquito","Pharsa",
"Phoveus","Popol and Kupa","Rafaela","Roger","Ruby","Saber","Selena","Silvanna","Sun",
"Terizla","Thamuz","Tigreal","Uranus","Vale","Valentina","Valir","Vexana","Wanwan","X.Borg",
"Xavier","Yi Sun-shin","Yin","Yu Zhong","Yve","Zetian","Zhask","Zhuxin","Zilong"];

// ---------- ЗВУКИ ----------
const spinSound = new Audio("sounds/spin.mp3");
const winSound = new Audio("sounds/win.mp3");

spinSound.loop = true;
// ----------------------------

const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetWidth;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const center = () => canvas.width / 2;
const radius = () => canvas.width / 2 - 10;

function drawWheel(rotation = 0) {
    const slice = 2 * Math.PI / heroes.length;
    ctx.clearRect(0,0,canvas.width,canvas.height);

    heroes.forEach((hero, i) => {
        const angle = i * slice + rotation;
        ctx.beginPath();
        ctx.moveTo(center(), center());
        ctx.arc(center(), center(), radius(), angle, angle + slice);
        ctx.fillStyle = i % 2 ? "#ff9800" : "#ffc107";
        ctx.fill();

        ctx.save();
        ctx.translate(center(), center());
        ctx.rotate(angle + slice / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#000";
        ctx.font = `${canvas.width/28}px Arial`;
        ctx.fillText(hero, radius() - 10, 5);
        ctx.restore();
    });
}

drawWheel();

function spin() {

    spinSound.currentTime = 0;
    spinSound.play();

    const spins = Math.random() * 4000 + 3000;
    const duration = 3500;
    const start = performance.now();

    function animate(time) {
        const progress = Math.min((time - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const rotation = ease * spins * Math.PI / 180;
        drawWheel(rotation);

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {

            spinSound.pause();

            const slice = 2 * Math.PI / heroes.length;
            const index = Math.floor(
                heroes.length - (rotation % (2 * Math.PI)) / slice
            ) % heroes.length;

            const hero = heroes[index];

            document.getElementById("heroName").innerText = hero;
            document.getElementById("heroIcon").src = `icons/${hero}.png`;

            winSound.play();
        }
    }
    requestAnimationFrame(animate);
}
const pCanvas = document.getElementById("particles");
const pCtx = pCanvas.getContext("2d");

function resizeParticles() {
    pCanvas.width = innerWidth;
    pCanvas.height = innerHeight;
}
window.addEventListener("resize", resizeParticles);
resizeParticles();
    explode(innerWidth / 2, innerHeight / 2);
if (navigator.vibrate) {
    navigator.vibrate([50, 30, 50, 30, 120]);
}
document.body.classList.add("dark");
setTimeout(() => {
    document.body.classList.remove("dark");
}, 1200);
const STREAMER_MODE = true;

function explode(x, y) {
    for (let i = 0; i < 80; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;

        let px = x, py = y;
        let life = 60;

        function anim() {
            pCtx.fillStyle = "rgba(255,215,0,0.8)";
            pCtx.beginPath();
            pCtx.arc(px, py, 3, 0, Math.PI * 2);
            pCtx.fill();

            px += Math.cos(angle) * speed;
            py += Math.sin(angle) * speed;
            life--;

            if (life > 0) requestAnimationFrame(anim);
        }
        anim();
    }
}

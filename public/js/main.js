function confirmar(){
    window.location.href="https://forms.gle/QovBgH36SJ8h9Dm17";
}

/* ===== SISTEMA DE BRASAS DINÁMICAS ===== */

const canvas = document.getElementById('embers');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 120;

function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle{
    constructor(){
        this.reset();
    }

    reset(){
        this.x = Math.random()*canvas.width;
        this.y = canvas.height + Math.random()*100;
        this.size = Math.random()*3 + 1;
        this.speedY = Math.random()*1.5 + 0.5;
        this.speedX = (Math.random()-0.5)*0.5;
        this.opacity = Math.random()*0.5 + 0.3;
    }

    update(){
        this.y -= this.speedY;
        this.x += this.speedX;

        if(this.y < -10){
            this.reset();
        }
    }

    draw(){
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(255, ${Math.floor(Math.random()*120)}, 0, ${this.opacity})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = "rgba(255,80,0,0.8)";
        ctx.fill();
    }
}

for(let i=0;i<particleCount;i++){
    particles.push(new Particle());
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

animate();
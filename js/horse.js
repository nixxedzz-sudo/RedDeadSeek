// ==========================================
// horse.js - Cavalo (v0.7 - Detalhado)
// ==========================================

class Horse {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 320;
        this.animTimer = 0;
        this.animFrame = 0;
        this.isMounted = false;
        this.direction = 'right';
        this.isMoving = false;
    }

    update(dt, playerMoving, mounted, playerDir) {
        if (mounted) {
            this.direction = playerDir;
            this.isMoving = playerMoving;
        } else {
            this.isMoving = false;
        }

        if (this.isMoving) {
            this.animTimer += dt;
            const animSpeed = mounted ? 0.1 : 0.2;
            if (this.animTimer > animSpeed) {
                this.animTimer = 0;
                this.animFrame = (this.animFrame + 1) % 4;
            }
        } else {
            this.animFrame = 0;
        }
    }

    draw(ctx, camX, camY) {
        const sx = Math.round(this.x - camX);
        const sy = Math.round(this.y - camY);
        
        ctx.save();

        let flip = 1;
        if (this.direction === 'left') flip = -1;

        ctx.translate(sx, sy);
        ctx.scale(flip, 1);
        ctx.translate(-sx, -sy);

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(sx, sy + 25, 35, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        const legOff1 = (this.animFrame === 1 || this.animFrame === 3) ? 5 : 0;
        const legOff2 = (this.animFrame === 1 || this.animFrame === 3) ? -5 : 0;

        const isSide = this.direction === 'left' || this.direction === 'right';

        let cBody = '#8b5a2b';
        let cBelly = '#a8764b';
        let cLeg = '#4a2a10';
        let cHair = '#2a1a0a';

        if (isSide) {
            // Pernas traseiras
            ctx.fillStyle = cLeg;
            ctx.fillRect(sx - 24, sy + 8, 8, 22 + legOff2);
            ctx.fillRect(sx - 10, sy + 8, 8, 22 + legOff1);

            // Corpo
            ctx.fillStyle = cBody;
            ctx.beginPath();
            ctx.ellipse(sx, sy, 30, 20, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Barriga
            ctx.fillStyle = cBelly;
            ctx.beginPath();
            ctx.ellipse(sx, sy + 6, 22, 12, 0, 0, Math.PI * 2);
            ctx.fill();

            // Pescoço
            ctx.fillStyle = cBody;
            ctx.beginPath();
            ctx.moveTo(sx + 18, sy - 10);
            ctx.lineTo(sx + 35, sy - 28);
            ctx.lineTo(sx + 42, sy - 15);
            ctx.lineTo(sx + 22, sy + 8);
            ctx.closePath();
            ctx.fill();

            // Cabeça
            ctx.fillStyle = cBody;
            ctx.beginPath();
            ctx.ellipse(sx + 38, sy - 22, 12, 9, -0.3, 0, Math.PI * 2);
            ctx.fill();
            
            // Focinho
            ctx.fillStyle = cLeg;
            ctx.beginPath();
            ctx.ellipse(sx + 48, sy - 17, 6, 7, -0.3, 0, Math.PI * 2);
            ctx.fill();

            // Olho
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(sx + 38, sy - 26, 2, 0, Math.PI * 2);
            ctx.fill();

            // Crina e Topete
            ctx.fillStyle = cHair;
            ctx.beginPath();
            ctx.moveTo(sx + 18, sy - 12);
            ctx.lineTo(sx + 28, sy - 30);
            ctx.lineTo(sx + 36, sy - 28);
            ctx.lineTo(sx + 22, sy - 10);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.arc(sx + 34, sy - 32, 5, 0, Math.PI * 2);
            ctx.fill();

            // Pernas dianteiras
            ctx.fillStyle = cLeg;
            ctx.fillRect(sx + 14, sy + 8, 8, 22 + legOff1);
            ctx.fillRect(sx + 26, sy + 8, 8, 22 + legOff2);

            // Cauda
            ctx.strokeStyle = cHair;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(sx - 30, sy - 8);
            ctx.quadraticCurveTo(sx - 45, sy - 2 + legOff1, sx - 42, sy + 15);
            ctx.stroke();

        } else {
            // Frente / Costas
            if (this.direction === 'up') {
                ctx.fillStyle = cLeg;
                ctx.fillRect(sx - 20, sy + 8, 8, 20);
                ctx.fillRect(sx + 12, sy + 8, 8, 20);
            }

            ctx.fillStyle = cBody;
            ctx.beginPath();
            ctx.ellipse(sx, sy, 24, 28, 0, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = cBelly;
            ctx.beginPath();
            ctx.ellipse(sx, sy, 16, 20, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = cBody;
            ctx.beginPath();
            ctx.arc(sx, sy - 28, 12, 0, Math.PI * 2);
            ctx.fill();
            
            if (this.direction === 'down') {
                ctx.fillStyle = cLeg;
                ctx.beginPath();
                ctx.arc(sx, sy - 22, 7, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = '#000';
                ctx.beginPath();
                ctx.arc(sx - 5, sy - 30, 2, 0, Math.PI * 2);
                ctx.arc(sx + 5, sy - 30, 2, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = cHair;
                ctx.beginPath();
                ctx.arc(sx, sy - 36, 6, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillStyle = cHair;
                ctx.beginPath();
                ctx.arc(sx, sy - 28, 12, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = cLeg;
            if (this.direction === 'down') {
                ctx.fillRect(sx - 20, sy + 8, 8, 20);
                ctx.fillRect(sx + 12, sy + 8, 8, 20);
            }

            if (this.direction === 'up') {
                ctx.strokeStyle = cHair;
                ctx.lineWidth = 6;
                ctx.beginPath();
                ctx.moveTo(sx, sy + 20);
                ctx.lineTo(sx, sy + 32);
                ctx.stroke();
            }
        }

        if (this.isMounted) {
            ctx.fillStyle = '#8b4513';
            if (isSide) {
                ctx.fillRect(sx - 10, sy - 16, 20, 8);
                ctx.fillStyle = '#d4a017';
                ctx.fillRect(sx - 2, sy - 16, 5, 8);
            } else {
                ctx.fillRect(sx - 12, sy - 10, 24, 8);
                ctx.fillStyle = '#d4a017';
                ctx.fillRect(sx - 2, sy - 10, 5, 8);
            }
        }

        ctx.restore();
    }
}

// ==========================================
// horse.js - Cavalo (v0.8 - Ultra)
// ==========================================

class Horse {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 280;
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
            if (this.animTimer > 0.15) {
                this.animTimer = 0;
                this.animFrame = (this.animFrame + 1) % 2;
            }
        } else {
            this.animFrame = 0;
        }
    }

    draw(ctx, camX, camY) {
        const sx = Math.round(this.x - camX);
        const sy = Math.round(this.y - camY);
        
        ctx.save();

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath();
        ctx.ellipse(sx, sy + 15, 25, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        let flip = 1;
        if (this.direction === 'left') flip = -1;

        ctx.translate(sx, sy);
        ctx.scale(flip, 1);

        const pSize = 2;
        let spriteDir = (this.direction === 'left' || this.direction === 'right') ? 'right' : 'down';
        const sprite = HORSE_SPRITES[spriteDir][this.animFrame];

        for (let row = 0; row < sprite.length; row++) {
            for (let col = 0; col < sprite[row].length; col++) {
                const pixel = sprite[row][col];
                if (pixel === '.') continue;
                
                let color = null;
                if (pixel === 'H') color = PALETTE.HO1;
                if (pixel === '1') color = PALETTE.HO1;
                if (pixel === '2') color = PALETTE.HO2;
                if (pixel === '3') color = PALETTE.HO3;
                if (pixel === 'M') color = PALETTE.HM1;

                if (color) {
                    ctx.fillStyle = color;
                    ctx.fillRect((col - 16) * pSize, (row - 12) * pSize, pSize, pSize);
                }
            }
        }

        ctx.restore();
    }
}

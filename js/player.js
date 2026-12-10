// ==========================================
// player.js - Jogador (v0.8 - Ultra)
// ==========================================

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 140;
        this.runSpeed = 240;
        this.direction = 'down';
        this.animTimer = 0;
        this.animFrame = 0;
        this.isMoving = false;
        this.isWet = false;
        this.wetness = 0;
        this.colRadius = 12;
        this.palette = {
            'H': PALETTE.H1, 'P': PALETTE.P1, 'C': PALETTE.C1,
            'S': PALETTE.S1, 'L': PALETTE.SC1, 'B': PALETTE.H2
        };
    }

    update(dt, state) {
        let dx = 0, dy = 0;
        if (state.keys['w'] || state.keys['arrowup']) { dy -= 1; this.direction = 'up'; }
        if (state.keys['s'] || state.keys['arrowdown']) { dy += 1; this.direction = 'down'; }
        if (state.keys['a'] || state.keys['arrowleft']) { dx -= 1; this.direction = 'left'; }
        if (state.keys['d'] || state.keys['arrowright']) { dx += 1; this.direction = 'right'; }

        this.isMoving = dx !== 0 || dy !== 0;
        
        const inWater = isPointInPolygon(this.x, this.y, lakePolygon);
        if (inWater) {
            this.wetness = 100;
            this.isWet = true;
        } else if (this.isWet) {
            this.wetness -= 30 * dt;
            if (this.wetness <= 0) {
                this.wetness = 0;
                this.isWet = false;
            }
        }

        const wantRun = (state.keys['shift']) && this.isMoving && state.stamina > 0 && !state.mounted && !this.isWet;
        let speed = this.speed;
        if (state.mounted) speed = horse.speed;
        else if (this.isWet) speed *= 0.6;
        else if (wantRun) speed = this.runSpeed;

        if (wantRun) state.stamina = Math.max(0, state.stamina - 30 * dt);
        else state.stamina = Math.min(state.maxStamina, state.stamina + 20 * dt);

        if (this.isMoving) {
            const len = Math.sqrt(dx * dx + dy * dy);
            dx /= len; dy /= len;
            let nextX = this.x + dx * speed * dt;
            let nextY = this.y + dy * speed * dt;
            
            if (!this.checkAllCollisions(nextX, this.y, state.mounted)) this.x = nextX;
            if (!this.checkAllCollisions(this.x, nextY, state.mounted)) this.y = nextY;

            this.animTimer += dt;
            if (this.animTimer > 0.15) {
                this.animTimer = 0;
                this.animFrame = (this.animFrame + 1) % 2;
            }
        } else {
            this.animFrame = 0;
        }

        if (state.mounted) {
            horse.x = this.x;
            horse.y = this.y;
        }
    }

    checkAllCollisions(nx, ny, isMounted) {
        for (const h of houses) {
            if (nx + this.colRadius > h.x && nx - this.colRadius < h.x + 120 &&
                ny + this.colRadius > h.y + 30 && ny - this.colRadius < h.y + 100) return true;
        }
        for (const t of trees) {
            if (Math.hypot(nx - t.x, ny - (t.y - 20)) < 30 + this.colRadius) return true;
        }
        if (!isMounted && Math.hypot(nx - horse.x, ny - horse.y) < 30 + this.colRadius) return true;
        return false;
    }

    draw(ctx, camX, camY, mounted) {
        const sx = Math.round(this.x - camX);
        const sy = Math.round(this.y - camY);
        const drawY = mounted ? sy - 15 : sy;
        
        ctx.save();

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath();
        ctx.ellipse(sx, sy + 15, 12, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pega o sprite da direção
        let spriteDir = this.direction;
        if (spriteDir === 'left') spriteDir = 'right'; // Espelha depois
        
        const sprite = PLAYER_SPRITES[spriteDir][this.animFrame];
        const pSize = 2; // Escala do pixel

        ctx.translate(sx, drawY - 15);
        if (this.direction === 'left') ctx.scale(-1, 1);

        // Desenha o sprite
        for (let row = 0; row < sprite.length; row++) {
            for (let col = 0; col < sprite[row].length; col++) {
                const pixel = sprite[row][col];
                if (pixel === '.') continue;
                
                let color = PALETTE[pixel];
                if (pixel === '1') color = PALETTE.P1;
                if (pixel === '2') color = PALETTE.P2;
                
                if (this.isWet && (pixel === 'C' || pixel === 'H')) {
                    color = '#2b4b6b'; // Tom azulado se molhado
                }

                if (color) {
                    ctx.fillStyle = color;
                    ctx.fillRect(col * pSize, row * pSize, pSize, pSize);
                }
            }
        }

        ctx.restore();
    }
}

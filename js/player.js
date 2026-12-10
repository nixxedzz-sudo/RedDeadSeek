// ==========================================
// player.js - Jogador (v0.7 - Detalhado)
// ==========================================

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 180;
        this.runSpeed = 300;
        this.direction = 'down';
        this.animTimer = 0;
        this.animFrame = 0;
        this.isMoving = false;
        this.isWet = false;
        this.wetness = 0;
        this.colRadius = 12;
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
        state.running = wantRun;

        let speed = this.speed;
        if (state.mounted) speed = horse.speed;
        else if (this.isWet) speed *= 0.6;
        else if (wantRun) speed = this.runSpeed;

        if (wantRun) state.stamina = Math.max(0, state.stamina - 30 * dt);
        else state.stamina = Math.min(state.maxStamina, state.stamina + 20 * dt);

        if (this.isMoving) {
            const len = Math.sqrt(dx * dx + dy * dy);
            dx /= len;
            dy /= len;

            let nextX = this.x + dx * speed * dt;
            let nextY = this.y + dy * speed * dt;

            if (!this.checkAllCollisions(nextX, this.y, state.mounted)) this.x = nextX;
            if (!this.checkAllCollisions(this.x, nextY, state.mounted)) this.y = nextY;

            this.x = Math.max(20, Math.min(WORLD.width - 20, this.x));
            this.y = Math.max(20, Math.min(WORLD.height - 20, this.y));

            this.animTimer += dt;
            if (this.animTimer > 0.12) {
                this.animTimer = 0;
                this.animFrame = (this.animFrame + 1) % 4;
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
            if (nx + this.colRadius > h.x && nx - this.colRadius < h.x + h.w &&
                ny + this.colRadius > h.y + h.h * 0.3 && ny - this.colRadius < h.y + h.h) {
                return true;
            }
        }
        for (const r of rocks) {
            const dist = Math.hypot(nx - r.x, ny - r.y);
            if (dist < (r.size * 1.2) + this.colRadius) return true;
        }
        for (const t of trees) {
            const dist = Math.hypot(nx - t.x, ny - (t.y - t.size * 0.5));
            if (dist < t.size * 0.8 + this.colRadius) return true;
        }
        if (!isMounted) {
            if (Math.hypot(nx - horse.x, ny - horse.y) < 30 + this.colRadius) return true;
        }
        return false;
    }

    draw(ctx, camX, camY, mounted) {
        const sx = Math.round(this.x - camX);
        const sy = Math.round(this.y - camY);
        const inWater = isPointInPolygon(this.x, this.y, lakePolygon);
        const drawY = mounted ? sy - 15 : (inWater ? sy + 10 : sy);
        
        ctx.save();

        // Sombra
        if (!inWater) {
            ctx.fillStyle = 'rgba(0,0,0,0.4)';
            ctx.beginPath();
            ctx.ellipse(sx, sy + 22, 18, 7, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        const legOffset = (this.animFrame === 1 || this.animFrame === 3) ? 4 : 0;
        
        let cCoat = '#6b4423';
        let cShadow = '#4a2e15';
        let cPants = '#2a1a0a';
        let cSkin = '#e8b88a';
        let cHat = '#3a2410';
        let cScarf = '#a02c2c';
        
        if (this.isWet) {
            cCoat = '#2b4b6b'; cShadow = '#1a2b3b'; cPants = '#1a2b3b'; cScarf = '#5a1a1a';
        }

        if (this.direction === 'down' || this.direction === 'up') {
            // Pernas
            ctx.fillStyle = cPants;
            if (!mounted) {
                ctx.fillRect(sx - 10, drawY + 20 - legOffset, 7, 10);
                ctx.fillRect(sx + 3, drawY + 20 + legOffset, 7, 10);
            } else {
                ctx.fillRect(sx - 14, drawY + 14, 7, 12);
                ctx.fillRect(sx + 7, drawY + 14, 7, 12);
            }

            // Braços
            if (!mounted) {
                ctx.fillStyle = cCoat;
                if (this.direction === 'down') {
                    ctx.fillRect(sx - 20, drawY - 4 + legOffset, 7, 16);
                    ctx.fillRect(sx + 13, drawY - 4 - legOffset, 7, 16);
                } else {
                    ctx.fillRect(sx - 20, drawY - 4 - legOffset, 7, 16);
                    ctx.fillRect(sx + 13, drawY - 4 + legOffset, 7, 16);
                }
            }

            // Corpo
            ctx.fillStyle = cCoat;
            ctx.beginPath();
            ctx.roundRect(sx - 14, drawY - 10, 28, 30, 5);
            ctx.fill();
            
            // Sombra do corpo
            ctx.fillStyle = cShadow;
            ctx.beginPath();
            ctx.roundRect(sx - 14, drawY - 10, 7, 30, 5);
            ctx.fill();

            // Cinto
            ctx.fillStyle = '#3a2410';
            ctx.fillRect(sx - 14, drawY + 8, 28, 5);
            ctx.fillStyle = this.isWet ? '#a0a0a0' : '#d4a017';
            ctx.fillRect(sx - 4, drawY + 8, 8, 5);

            // Lenço
            ctx.fillStyle = cScarf;
            ctx.fillRect(sx - 10, drawY - 5, 20, 6);

            // Cabeça
            ctx.fillStyle = cSkin;
            ctx.beginPath();
            ctx.arc(sx, drawY - 20, 12, 0, Math.PI * 2);
            ctx.fill();

            // Rosto
            if (this.direction === 'down') {
                ctx.fillStyle = '#1a1a1a';
                ctx.fillRect(sx - 6, drawY - 22, 3, 4);
                ctx.fillRect(sx + 3, drawY - 22, 3, 4);
                ctx.fillStyle = '#4a2a10';
                ctx.fillRect(sx - 5, drawY - 14, 10, 2);
            }

            // Chapéu
            ctx.fillStyle = cHat;
            ctx.beginPath();
            ctx.ellipse(sx, drawY - 26, 20, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillRect(sx - 10, drawY - 38, 20, 12);
        } 
        else {
            // Lados
            ctx.fillStyle = cPants;
            if (!mounted) {
                if (this.direction === 'right') {
                    ctx.fillRect(sx + 3 - legOffset, drawY + 20, 7, 10);
                    ctx.fillRect(sx - 5 + legOffset, drawY + 20, 7, 10);
                } else {
                    ctx.fillRect(sx - 10 + legOffset, drawY + 20, 7, 10);
                    ctx.fillRect(sx + 3 - legOffset, drawY + 20, 7, 10);
                }
            } else {
                ctx.fillRect(sx - 12, drawY + 14, 7, 12);
                ctx.fillRect(sx + 5, drawY + 14, 7, 12);
            }

            if (!mounted) {
                ctx.fillStyle = cCoat;
                const armOff = (this.direction === 'right') ? -legOffset : legOffset;
                ctx.fillRect(sx - 5 + armOff, drawY - 5, 7, 16);
            }

            ctx.fillStyle = cCoat;
            ctx.beginPath();
            ctx.roundRect(sx - 10, drawY - 10, 20, 30, 5);
            ctx.fill();
            
            ctx.fillStyle = cShadow;
            if (this.direction === 'right') {
                ctx.fillRect(sx - 10, drawY - 10, 5, 30);
            } else {
                ctx.fillRect(sx + 5, drawY - 10, 5, 30);
            }

            ctx.fillStyle = '#3a2410';
            ctx.fillRect(sx - 10, drawY + 8, 20, 5);
            
            ctx.fillStyle = cScarf;
            ctx.fillRect(sx - 8, drawY - 5, 16, 5);

            ctx.fillStyle = cSkin;
            ctx.beginPath();
            ctx.arc(sx, drawY - 20, 12, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#1a1a1a';
            if (this.direction === 'right') {
                ctx.fillRect(sx + 4, drawY - 22, 3, 4);
            } else {
                ctx.fillRect(sx - 7, drawY - 22, 3, 4);
            }

            ctx.fillStyle = cHat;
            ctx.beginPath();
            ctx.ellipse(sx, drawY - 26, 22, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillRect(sx - 10, drawY - 38, 20, 12);
        }
        
        ctx.restore();
    }
}

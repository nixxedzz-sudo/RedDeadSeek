// ==========================================
// world.js - Cenário e Mundo (v0.8 - Ultra)
// ==========================================

const WORLD = { width: 4000, height: 4000 };
const lakePolygon = [
    { x: 1800, y: 1300 }, { x: 2200, y: 1250 }, { x: 2400, y: 1500 },
    { x: 2350, y: 1800 }, { x: 2100, y: 2000 }, { x: 1700, y: 1900 },
    { x: 1500, y: 1600 }, { x: 1600, y: 1350 }
];

const houses = [
    { x: 600, y: 600, type: 'saloon' },
    { x: 600, y: 800, type: 'house' },
    { x: 600, y: 1000, type: 'house' },
    { x: 1000, y: 600, type: 'house' },
    { x: 1000, y: 800, type: 'house' },
    { x: 1000, y: 1000, type: 'house' }
];

const trees = [];
const rocks = [];
const grassTufts = [];

function generateScenery() {
    // Posições manuais para a natureza
    for (let i = 0; i < 300; i++) {
        let x = 200 + Math.random() * 3600;
        let y = 200 + Math.random() * 3600;
        
        if (x > 500 && x < 1100 && y > 500 && y < 1100) continue;
        if (isPointInPolygon(x, y, lakePolygon)) continue;
        
        if (i % 3 === 0) trees.push({ x, y });
        else if (i % 3 === 1) rocks.push({ x, y });
        else grassTufts.push({ x, y });
    }
}

function isPointInPolygon(x, y, polygon) {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].x, yi = polygon[i].y;
        const xj = polygon[j].x, yj = polygon[j].y;
        const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        if (intersect) inside = !inside;
    }
    return inside;
}

function drawGround(ctx, camX, camY) {
    // Chão de terra batida com textura rica
    const spacing = 15;
    const startX = Math.floor(camX / spacing) * spacing;
    const startY = Math.floor(camY / spacing) * spacing;
    
    for (let x = startX; x < camX + canvas.width + spacing; x += spacing) {
        for (let y = startY; y < camY + canvas.height + spacing; y += spacing) {
            const seed = (x * 13 + y * 7) % 100;
            if (seed < 40) {
                ctx.fillStyle = PALETTE.D2;
                ctx.fillRect(x - camX, y - camY, 8, 8);
            } else if (seed < 70) {
                ctx.fillStyle = PALETTE.G2;
                ctx.fillRect(x - camX, y - camY, 8, 8);
            } else if (seed < 85) {
                ctx.fillStyle = PALETTE.G3;
                ctx.fillRect(x - camX + 4, y - camY + 4, 4, 4);
            }
        }
    }
}

function drawLake(ctx, camX, camY, time) {
    // Desenha o polígono com gradiente
    ctx.beginPath();
    ctx.moveTo(lakePolygon[0].x - camX, lakePolygon[0].y - camY);
    for (let i = 1; i < lakePolygon.length; i++) {
        ctx.lineTo(lakePolygon[i].x - camX, lakePolygon[i].y - camY);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, 1200 - camY, 0, 2000 - camY);
    grad.addColorStop(0, PALETTE.W1);
    grad.addColorStop(1, PALETTE.W4);
    
    ctx.fillStyle = grad;
    ctx.fill();
    
    ctx.strokeStyle = PALETTE.W3;
    ctx.lineWidth = 4;
    ctx.stroke();
}

function drawHouse(ctx, house, camX, camY) {
    const sx = house.x - camX;
    const sy = house.y - camY;
    if (sx < -200 || sx > canvas.width + 200 || sy < -200 || sy > canvas.height + 200) return;
    
    // Desenha o sprite da casa (simulado com drawAdvancedSprite, mas como o sprite é grande, 
    // vou fazer um desenho manual otimizado)
    const w = 120;
    const h = 100;
    
    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(sx + 10, sy + 10, w, h);
    
    // Parede de madeira
    ctx.fillStyle = PALETTE.WD2;
    ctx.fillRect(sx, sy, w, h);
    
    // Telhado
    ctx.fillStyle = PALETTE.R2;
    ctx.beginPath();
    ctx.moveTo(sx - 15, sy);
    ctx.lineTo(sx + w / 2, sy - 50);
    ctx.lineTo(sx + w + 15, sy);
    ctx.fill();
    
    // Janela e porta
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(sx + 20, sy + 30, 20, 20);
    ctx.fillRect(sx + w - 40, sy + 30, 20, 20);
    ctx.fillStyle = PALETTE.WD4;
    ctx.fillRect(sx + w / 2 - 15, sy + h - 40, 30, 40);
    
    // Detalhes (Linhas de tábuas)
    ctx.strokeStyle = PALETTE.WD3;
    ctx.lineWidth = 1;
    for (let i = 0; i < h; i += 10) {
        ctx.beginPath();
        ctx.moveTo(sx, sy + i);
        ctx.lineTo(sx + w, sy + i);
        ctx.stroke();
    }
}

function drawTree(ctx, tree, camX, camY) {
    const sx = tree.x - camX;
    const sy = tree.y - camY;
    if (sx < -100 || sx > canvas.width + 100 || sy < -100 || sy > canvas.height + 100) return;

    // Desenha usando primitivas mas com cores do sprite
    ctx.fillStyle = PALETTE.WD3;
    ctx.fillRect(sx - 6, sy - 15, 12, 40);
    
    ctx.fillStyle = PALETTE.G3;
    ctx.beginPath();
    ctx.arc(sx, sy - 30, 25, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = PALETTE.G2;
    ctx.beginPath();
    ctx.arc(sx - 8, sy - 35, 18, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = PALETTE.G1;
    ctx.beginPath();
    ctx.arc(sx - 5, sy - 40, 10, 0, Math.PI * 2);
    ctx.fill();
}

function drawRock(ctx, rock, camX, camY) {
    const sx = rock.x - camX;
    const sy = rock.y - camY;
    if (sx < -50 || sx > canvas.width + 50 || sy < -50 || sy > canvas.height + 50) return;

    ctx.fillStyle = '#6a6a6a';
    ctx.beginPath();
    ctx.moveTo(sx - 10, sy + 5);
    ctx.lineTo(sx - 5, sy - 10);
    ctx.lineTo(sx + 8, sy - 8);
    ctx.lineTo(sx + 12, sy + 5);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#8a8a8a';
    ctx.beginPath();
    ctx.moveTo(sx - 5, sy - 10);
    ctx.lineTo(sx + 8, sy - 8);
    ctx.lineTo(sx + 2, sy - 2);
    ctx.fill();
}

function drawGrassTufts(ctx, camX, camY) {
    for (const g of grassTufts) {
        const sx = g.x - camX;
        const sy = g.y - camY;
        if (sx < -10 || sx > canvas.width + 10 || sy < -10 || sy > canvas.height + 10) continue;
        
        ctx.fillStyle = PALETTE.G1;
        ctx.fillRect(sx - 2, sy - 6, 2, 6);
        ctx.fillRect(sx + 2, sy - 8, 2, 8);
        ctx.fillRect(sx, sy - 4, 2, 4);
    }
}

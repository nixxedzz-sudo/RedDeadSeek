// ==========================================
// world.js - Cenário e Mundo (v0.7 - Ultra)
// ==========================================

const WORLD = {
    width: 4000,
    height: 4000,
    tileSize: 64
};

// Lago com formato orgânico
const lakePolygon = [
    { x: 1800, y: 1300 }, { x: 2200, y: 1250 }, { x: 2400, y: 1500 },
    { x: 2350, y: 1800 }, { x: 2100, y: 2000 }, { x: 1700, y: 1900 },
    { x: 1500, y: 1600 }, { x: 1600, y: 1350 }
];

// Mapa Manual: Cidade principal e arredores
const houses = [
    // Rua Principal (Lado Esquerdo)
    { x: 600, y: 600, w: 160, h: 120, type: 'saloon', color: '#8b5a2b', roof: '#5a3a1e' },
    { x: 600, y: 780, w: 140, h: 110, type: 'store', color: '#a87b4f', roof: '#6b4423' },
    { x: 600, y: 950, w: 150, h: 115, type: 'house', color: '#c49a6c', roof: '#4a2e15' },
    
    // Rua Principal (Lado Direito)
    { x: 1000, y: 600, w: 150, h: 115, type: 'bank', color: '#9c6644', roof: '#5a3a1e' },
    { x: 1000, y: 780, w: 140, h: 110, type: 'house', color: '#8b6b3d', roof: '#6b4423' },
    { x: 1000, y: 950, w: 160, h: 120, type: 'stable', color: '#7a5c3a', roof: '#4a2e15' },
    
    // Arredores (Fazendas e Cabana)
    { x: 300, y: 1500, w: 130, h: 105, type: 'house', color: '#a87b4f', roof: '#5a3a1e' },
    { x: 1600, y: 400, w: 150, h: 120, type: 'barn', color: '#8b3a2b', roof: '#4a2e15' },
    { x: 2500, y: 800, w: 140, h: 110, type: 'house', color: '#c49a6c', roof: '#6b4423' },
    { x: 3000, y: 2500, w: 160, h: 130, type: 'saloon', color: '#8b5a2b', roof: '#5a3a1e' }
];

// Cercas (posições manuais)
const fences = [
    { x: 500, y: 1100, w: 200, h: 10 },
    { x: 1200, y: 1100, w: 200, h: 10 },
    { x: 500, y: 1100, w: 10, h: 150 },
    { x: 1390, y: 1100, w: 10, h: 150 }
];

// Poço central
const well = { x: 800, y: 850 };

// Natureza (Cactos, Arbustos, Pedras, Árvores)
const trees = [];
const cacti = [];
const bushes = [];
const rocks = [];
const grassTufts = [];
const flowers = [];
const puddles = [];

// Função de geração de natureza (posições fixas e orgânicas)
function generateScenery() {
    // Árvores em volta da cidade e do lago
    for (let i = 0; i < 150; i++) {
        let x = 200 + Math.random() * 3500;
        let y = 200 + Math.random() * 3500;
        
        // Evita a área central da cidade
        if (x > 500 && x < 1200 && y > 500 && y < 1100) continue;
        if (isPointInPolygon(x, y, lakePolygon)) continue;
        
        trees.push({
            x, y,
            size: 35 + Math.random() * 25,
            leafDark: '#1e3a0f', leafMid: '#2d6a1e', leafLight: '#4a9a3a'
        });
    }

    // Cactos (Mais próximos de áreas secas)
    for (let i = 0; i < 40; i++) {
        let x = 1500 + Math.random() * 2000;
        let y = 1500 + Math.random() * 2000;
        if (isPointInPolygon(x, y, lakePolygon)) continue;
        cacti.push({ x, y, size: 20 + Math.random() * 15 });
    }

    // Arbustos
    for (let i = 0; i < 80; i++) {
        let x = 200 + Math.random() * 3600;
        let y = 200 + Math.random() * 3600;
        if (x > 500 && x < 1200 && y > 500 && y < 1100) continue;
        if (isPointInPolygon(x, y, lakePolygon)) continue;
        bushes.push({ x, y, size: 15 + Math.random() * 10 });
    }

    // Pedras
    for (let i = 0; i < 100; i++) {
        let x = 200 + Math.random() * 3600;
        let y = 200 + Math.random() * 3600;
        if (x > 500 && x < 1200 && y > 500 && y < 1100) continue;
        if (isPointInPolygon(x, y, lakePolygon)) continue;
        rocks.push({ 
            x, y, 
            size: 10 + Math.random() * 20,
            points: generateRockPoints()
        });
    }

    // Grama (MUITOS tufos para textura)
    for (let i = 0; i < 8000; i++) {
        grassTufts.push({ 
            x: Math.random() * WORLD.width, 
            y: Math.random() * WORLD.height,
            shade: Math.random() > 0.7 ? '#3d6b1e' : (Math.random() > 0.5 ? '#4a7a2e' : '#5a8a3e')
        });
    }
    
    // Flores
    for (let i = 0; i < 500; i++) {
        flowers.push({ 
            x: Math.random() * WORLD.width, 
            y: Math.random() * WORLD.height,
            color: Math.random() > 0.5 ? '#ff6b6b' : (Math.random() > 0.5 ? '#ffd93d' : '#ffffff')
        });
    }

    // Poças de lama (perto da cidade)
    for (let i = 0; i < 20; i++) {
        let x = 600 + Math.random() * 800;
        let y = 600 + Math.random() * 500;
        puddles.push({ x, y, w: 30 + Math.random() * 40, h: 15 + Math.random() * 20 });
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

function generateRockPoints() {
    const pts = [];
    const numPts = 6 + Math.floor(Math.random() * 3);
    for (let i = 0; i < numPts; i++) {
        const angle = (i / numPts) * Math.PI * 2;
        const radius = 0.7 + Math.random() * 0.5;
        pts.push({ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius });
    }
    return pts;
}

// ==========================================
// FUNÇÕES DE DESENHO (Texturas Ricas)
// ==========================================

function drawGround(ctx, camX, camY) {
    // Chão base (Terra batida)
    ctx.fillStyle = '#6b5a3e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Textura de grama em camadas (Ruído procedural)
    const spacing = 25;
    const startX = Math.floor(camX / spacing) * spacing;
    const startY = Math.floor(camY / spacing) * spacing;
    
    for (let x = startX; x < camX + canvas.width + spacing; x += spacing) {
        for (let y = startY; y < camY + canvas.height + spacing; y += spacing) {
            // Variação de cor para simular grama seca/mato
            const seed = (x * 13 + y * 7) % 100;
            if (seed < 65) {
                const offsetX = (seed % 15);
                const offsetY = (seed % 20);
                const grassColor = seed < 30 ? '#4a6b2a' : (seed < 50 ? '#5a7a3a' : '#6b8a4a');
                
                ctx.fillStyle = grassColor;
                // Desenha pequenos tufos
                ctx.fillRect(x - camX + offsetX, y - camY + offsetY, 3, 6);
                ctx.fillRect(x - camX + offsetX + 4, y - camY + offsetY + 2, 2, 5);
            }
        }
    }

    // Desenha as poças de lama
    for (const p of puddles) {
        const sx = p.x - camX;
        const sy = p.y - camY;
        if (sx < -50 || sx > canvas.width + 50 || sy < -50 || sy > canvas.height + 50) continue;
        
        ctx.fillStyle = '#4a3a2a';
        ctx.beginPath();
        ctx.ellipse(sx, sy, p.w / 2, p.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Brilho da água na poça
        ctx.fillStyle = 'rgba(150, 180, 200, 0.3)';
        ctx.beginPath();
        ctx.ellipse(sx - 5, sy - 3, p.w / 4, p.h / 4, 0, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawLake(ctx, camX, camY, time) {
    ctx.save();
    
    // Polígono do Lago
    ctx.beginPath();
    ctx.moveTo(lakePolygon[0].x - camX, lakePolygon[0].y - camY);
    for (let i = 1; i < lakePolygon.length; i++) {
        ctx.lineTo(lakePolygon[i].x - camX, lakePolygon[i].y - camY);
    }
    ctx.closePath();

    // Gradiente de profundidade
    const minX = Math.min(...lakePolygon.map(p => p.x));
    const maxY = Math.max(...lakePolygon.map(p => p.y));
    const grad = ctx.createLinearGradient(minX - camX, 0, minX - camX, maxY - camY);
    grad.addColorStop(0, '#3a7ca5');
    grad.addColorStop(1, '#1e4d6b');
    
    ctx.fillStyle = grad;
    ctx.fill();

    // Borda de terra/areia
    ctx.strokeStyle = '#8b7355';
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.clip();

    // Ondas
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 40; i++) {
        const wy = 1200 + i * 25 - camY;
        ctx.beginPath();
        for (let wx = 1400; wx < 2500; wx += 15) {
            const offset = Math.sin((wx * 0.02) + (time * 2.5) + i) * 6;
            ctx.lineTo(wx - camX, wy + offset);
        }
        ctx.stroke();
    }

    // Brilhos na água
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    for (let i = 0; i < 30; i++) {
        const bx = 1500 + (Math.sin(time + i) * 0.5 + 0.5) * 800 - camX;
        const by = 1300 + (Math.cos(time * 0.8 + i) * 0.5 + 0.5) * 600 - camY;
        ctx.fillRect(bx, by, 3, 2);
    }

    ctx.restore();
}

function drawHouse(ctx, house, camX, camY) {
    const sx = house.x - camX;
    const sy = house.y - camY;

    if (sx + house.w < -200 || sx > canvas.width + 200 || sy + house.h < -200 || sy > canvas.height + 200) return;

    // Sombra no chão
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(sx + 10, sy + 10, house.w, house.h);

    // Parede
    ctx.fillStyle = house.color;
    ctx.fillRect(sx, sy, house.w, house.h);

    // Tábuas horizontais
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 2;
    for (let i = 0; i < house.h; i += 12) {
        ctx.beginPath();
        ctx.moveTo(sx, sy + i);
        ctx.lineTo(sx + house.w, sy + i);
        ctx.stroke();
    }

    // Telhado (Telhas sobrepostas)
    ctx.fillStyle = house.roof;
    ctx.beginPath();
    ctx.moveTo(sx - 20, sy);
    ctx.lineTo(sx + house.w / 2, sy - 70);
    ctx.lineTo(sx + house.w + 20, sy);
    ctx.closePath();
    ctx.fill();

    // Detalhes do telhado
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
        const ratio = i / 6;
        const yLine = sy - 70 * (1 - ratio);
        const xLeft = (sx - 20) + (house.w / 2 + 20) * (1 - ratio);
        const xRight = (sx + house.w + 20) - (house.w / 2 + 20) * (1 - ratio);
        
        ctx.beginPath();
        ctx.moveTo(xLeft, yLine);
        ctx.lineTo(xRight, yLine);
        ctx.stroke();
    }

    // Varanda (se for Saloon)
    if (house.type === 'saloon') {
        ctx.fillStyle = '#4a2e15';
        ctx.fillRect(sx - 10, sy + house.h - 20, house.w + 20, 20);
        // Postes da varanda
        ctx.fillStyle = '#3a2010';
        ctx.fillRect(sx - 5, sy + house.h - 30, 6, 30);
        ctx.fillRect(sx + house.w - 1, sy + house.h - 30, 6, 30);
    }

    // Porta
    ctx.fillStyle = '#2a1a0a';
    ctx.fillRect(sx + house.w / 2 - 20, sy + house.h - 50, 40, 50);
    // Maçaneta
    ctx.fillStyle = '#d4a017';
    ctx.beginPath();
    ctx.arc(sx + house.w / 2 + 10, sy + house.h - 25, 3, 0, Math.PI * 2);
    ctx.fill();

    // Janelas
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(sx + 20, sy + 30, 25, 25);
    ctx.fillRect(sx + house.w - 45, sy + 30, 25, 25);
    
    ctx.strokeStyle = '#2a1a0a';
    ctx.lineWidth = 4;
    ctx.strokeRect(sx + 20, sy + 30, 25, 25);
    ctx.strokeRect(sx + house.w - 45, sy + 30, 25, 25);
    
    // Reflexo no vidro
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fillRect(sx + 23, sy + 33, 10, 10);
    ctx.fillRect(sx + house.w - 42, sy + 33, 10, 10);
}

function drawTree(ctx, tree, camX, camY) {
    const sx = Math.round(tree.x - camX);
    const sy = Math.round(tree.y - camY);

    if (sx < -100 || sx > canvas.width + 100 || sy < -100 || sy > canvas.height + 100) return;

    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(sx + 15, sy + 15, tree.size * 0.8, tree.size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tronco
    ctx.fillStyle = '#3a2410';
    ctx.fillRect(sx - 8, sy - 15, 16, 45);

    // Copa (Camadas de blocos)
    ctx.fillStyle = tree.leafDark;
    ctx.fillRect(sx - tree.size * 0.8, sy - tree.size * 1.5, tree.size * 1.6, tree.size * 1.0);
    
    ctx.fillStyle = tree.leafMid;
    ctx.fillRect(sx - tree.size * 0.6, sy - tree.size * 1.8, tree.size * 1.2, tree.size * 1.0);
    
    ctx.fillStyle = tree.leafLight;
    ctx.fillRect(sx - tree.size * 0.3, sy - tree.size * 2.0, tree.size * 0.6, tree.size * 0.6);
}

function drawCactus(ctx, cactus, camX, camY) {
    const sx = cactus.x - camX;
    const sy = cactus.y - camY;
    if (sx < -50 || sx > canvas.width + 50 || sy < -50 || sy > canvas.height + 50) return;

    ctx.fillStyle = '#2d5a1e';
    ctx.fillRect(sx - 5, sy - 25, 10, 35);
    ctx.fillRect(sx - 15, sy - 15, 10, 15);
    ctx.fillRect(sx + 5, sy - 10, 10, 20);
    
    // Espinhos
    ctx.strokeStyle = '#1a3a0f';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(sx - 5, sy - 20 + i * 5);
        ctx.lineTo(sx - 10, sy - 20 + i * 5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(sx + 5, sy - 20 + i * 5);
        ctx.lineTo(sx + 10, sy - 20 + i * 5);
        ctx.stroke();
    }
}

function drawRock(ctx, rock, camX, camY) {
    const sx = rock.x - camX;
    const sy = rock.y - camY;
    if (sx < -50 || sx > canvas.width + 50 || sy < -50 || sy > canvas.height + 50) return;

    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(sx + 5, sy + rock.size * 0.7, rock.size, rock.size * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7a7a7a';
    ctx.beginPath();
    ctx.moveTo(sx + rock.points[0].x * rock.size, sy + rock.points[0].y * rock.size);
    for (let i = 1; i < rock.points.length; i++) {
        ctx.lineTo(sx + rock.points[i].x * rock.size, sy + rock.points[i].y * rock.size);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#4a4a4a';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Musgo (detalhe)
    ctx.fillStyle = '#3a5a2a';
    ctx.beginPath();
    ctx.arc(sx - rock.size * 0.3, sy - rock.size * 0.3, rock.size * 0.3, 0, Math.PI * 2);
    ctx.fill();
}

function drawGrassTufts(ctx, camX, camY) {
    for (const g of grassTufts) {
        const sx = g.x - camX;
        const sy = g.y - camY;
        if (sx < -10 || sx > canvas.width + 10 || sy < -10 || sy > canvas.height + 10) continue;
        
        ctx.fillStyle = g.shade;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - 4, sy + 10);
        ctx.lineTo(sx + 4, sy + 10);
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(sx + 6, sy + 3);
        ctx.lineTo(sx + 3, sy + 12);
        ctx.lineTo(sx + 9, sy + 12);
        ctx.fill();
    }

    for (const f of flowers) {
        const sx = f.x - camX;
        const sy = f.y - camY;
        if (sx < -10 || sx > canvas.width + 10 || sy < -10 || sy > canvas.height + 10) continue;
        
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(sx - 1, sy - 1, 1.5, 0, Math.PI * 2);
        ctx.fill();
    }
}

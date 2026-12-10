// ==========================================
// sprites.js - Matrizes de Pixel Art (v0.8)
// ==========================================

const PALETTE = {
    // Grama
    G1: '#6b8c42', G2: '#5a7a35', G3: '#4a692b', G4: '#3d5a20',
    // Terra
    D1: '#8c6b4a', D2: '#7a5a3a', D3: '#5e432b', D4: '#4a3320',
    // Água
    W1: '#4a90b8', W2: '#3a7a9e', W3: '#2a6080', W4: '#1e4a66',
    // Madeira / Casas
    WD1: '#c9a07a', WD2: '#a87d5a', WD3: '#8b5e3c', WD4: '#6b4528',
    // Telhado
    R1: '#a84a3a', R2: '#8c3a2b', R3: '#6b2a1e',
    // Personagem
    P1: '#e8c8a0', P2: '#d4a87a', // Pele
    C1: '#5a3a1e', C2: '#4a2e15', // Casaco
    H1: '#3a2410', H2: '#2a1a0a', // Chapéu
    S1: '#d4a017', S2: '#a87d10', // Cinto
    SC1: '#a02c2c', SC2: '#7a1a1a', // Lenço
    // Cavalo
    HO1: '#8b5a2b', HO2: '#6b3f1e', HO3: '#4a2a10', // Corpo
    HM1: '#2a1a0a', HM2: '#1a0a00', // Crina
    HS1: '#8b4513', HS2: '#d4a017' // Sela
};

// --- SPRITES DO JOGADOR (16x16) ---
const PLAYER_SPRITES = {
    down: [
        [
            "................",
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHHHHHHHHHH..",
            "..HHHHHHHHHHHH..",
            "....P1P1P1P1....",
            "....P1P1P1P1....",
            "...SC1SC1SC1SC1.",
            "..C1C1SC1SC1C1C1",
            "..C1C1C1C1C1C1C1",
            "...C1C1C1C1C1C1.",
            "...S1S1S1S1S1S1.",
            "...C2C2C2C2C2C2.",
            "....C2C2..C2C2..",
            "....C2C2..C2C2..",
            "....H2H2..H2H2.."
        ],
        [
            "................",
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHHHHHHHHHH..",
            "..HHHHHHHHHHHH..",
            "....P1P1P1P1....",
            "....P1P1P1P1....",
            "...SC1SC1SC1SC1.",
            "..C1C1SC1SC1C1C1",
            "..C1C1C1C1C1C1C1",
            "...C1C1C1C1C1C1.",
            "...S1S1S1S1S1S1.",
            "...C2C2C2C2C2C2.",
            ".....C2C2C2C2...",
            ".....C2C2C2C2...",
            ".....H2H2H2H2..."
        ]
    ],
    up: [
        [
            "................",
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHHHHHHHHHH..",
            "..HHHHHHHHHHHH..",
            "....P1P1P1P1....",
            "....P1P1P1P1....",
            "...C1C1C1C1C1...",
            "..C1C1C1C1C1C1C1",
            "..C1C1C1C1C1C1C1",
            "...C1C1C1C1C1C1.",
            "...S1S1S1S1S1S1.",
            "...C2C2C2C2C2C2.",
            "....C2C2..C2C2..",
            "....C2C2..C2C2..",
            "....H2H2..H2H2.."
        ],
        [
            "................",
            "....HHHHHHHH....",
            "...HHHHHHHHHH...",
            "..HHHHHHHHHHHH..",
            "..HHHHHHHHHHHH..",
            "....P1P1P1P1....",
            "....P1P1P1P1....",
            "...C1C1C1C1C1...",
            "..C1C1C1C1C1C1C1",
            "..C1C1C1C1C1C1C1",
            "...C1C1C1C1C1C1.",
            "...S1S1S1S1S1S1.",
            "...C2C2C2C2C2C2.",
            ".....C2C2C2C2...",
            ".....C2C2C2C2...",
            ".....H2H2H2H2..."
        ]
    ],
    right: [
        [
            "................",
            ".....HHHHHHH....",
            "....HHHHHHHHH...",
            "...HHHHHHHHHHH..",
            "...HHHHHHHHHHH..",
            ".....P1P1P1.....",
            ".....P1P1P1.....",
            "....SC1SC1SC1...",
            "...C1C1C1C1C1...",
            "...C1C1C1C1C1...",
            "....C1C1C1C1....",
            "....S1S1S1S1....",
            "....C2C2C2C2....",
            ".....C2C2C2.....",
            ".....C2C2C2.....",
            ".....H2H2H2....."
        ],
        [
            "................",
            ".....HHHHHHH....",
            "....HHHHHHHHH...",
            "...HHHHHHHHHHH..",
            "...HHHHHHHHHHH..",
            ".....P1P1P1.....",
            ".....P1P1P1.....",
            "....SC1SC1SC1...",
            "...C1C1C1C1C1...",
            "...C1C1C1C1C1...",
            "....C1C1C1C1....",
            "....S1S1S1S1....",
            "....C2C2C2C2....",
            "....C2C2C2C2....",
            "....C2C2C2C2....",
            "....H2H2H2H2...."
        ]
    ]
};

// --- SPRITES DO CAVALO (32x24) ---
const HORSE_SPRITES = {
    right: [
        [
            "................................",
            "...................HM1HM1HM1....",
            "..................HM1HM1HM1HM1..",
            "..................HO1HO1HO1HO1..",
            "..................HO1HO1HO1HM1..",
            "......HO1HO1HO1HO1HO1HO1HO1HM1..",
            "....HO1HO1HO1HO1HO1HO1HO1HO1....",
            "..HO1HO1HO1HO1HO1HO1HO1HO1......",
            ".HO1HO1HO1HO1HO1HO1HO1HO1.......",
            ".HO1HO1HO1HO1HO1HO1HO1HO1.......",
            "..HO2HO2HO2HO2HO2HO2HO2.........",
            "...HO2HO2..HO2HO2..HO2HO2.......",
            "....HO3.....HO3.....HO3.........",
            "................................"
        ],
        [
            "................................",
            "...................HM1HM1HM1....",
            "..................HM1HM1HM1HM1..",
            "..................HO1HO1HO1HO1..",
            "..................HO1HO1HO1HM1..",
            "......HO1HO1HO1HO1HO1HO1HO1HM1..",
            "....HO1HO1HO1HO1HO1HO1HO1HO1....",
            "..HO1HO1HO1HO1HO1HO1HO1HO1......",
            ".HO1HO1HO1HO1HO1HO1HO1HO1.......",
            ".HO1HO1HO1HO1HO1HO1HO1HO1.......",
            "..HO2HO2HO2HO2HO2HO2HO2.........",
            "...HO2HO2..HO2HO2..HO2HO2.......",
            ".....HO3.....HO3.....HO3........",
            "................................"
        ]
    ],
    down: [
        [
            "................................",
            "..........HM1HM1HM1HM1..........",
            ".........HM1HM1HM1HM1HM1........",
            ".........HO1HO1HO1HO1HO1........",
            ".........HO1HO1HO1HO1HO1........",
            "...........HO1HO1HO1............",
            "...........HO1HO1HO1............",
            "..........HO1HO1HO1HO1..........",
            "..........HO1HO1HO1HO1..........",
            "..........HO2HO2HO2HO2..........",
            "..........HO2HO2HO2HO2..........",
            "..........HO3HO3HO3HO3..........",
            "..........HO3HO3HO3HO3..........",
            "................................"
        ],
        [
            "................................",
            "..........HM1HM1HM1HM1..........",
            ".........HM1HM1HM1HM1HM1........",
            ".........HO1HO1HO1HO1HO1........",
            ".........HO1HO1HO1HO1HO1........",
            "...........HO1HO1HO1............",
            "...........HO1HO1HO1............",
            "..........HO1HO1HO1HO1..........",
            "..........HO1HO1HO1HO1..........",
            "..........HO2HO2HO2HO2..........",
            "..........HO2HO2HO2HO2..........",
            "..........HO3HO3HO3HO3..........",
            "..........HO3HO3HO3HO3..........",
            "................................"
        ]
    ]
};

// --- SPRITES DO CENÁRIO ---
const HOUSE_SPRITE = [
    "........................",
    ".......RRRRRRRRRR.......",
    ".....RRRRRRRRRRRRRR.....",
    "...RRRRRRRRRRRRRRRRRR...",
    ".RRRRRRRRRRRRRRRRRRRRRR.",
    "WD1WD1WD1WD1WD1WD1WD1WD1",
    "WD1WD1WD1WD1WD1WD1WD1WD1",
    "WD1WD1WD1WD1WD1WD1WD1WD1",
    "WD1WD1WD1WD1WD1WD1WD1WD1",
    "WD1WD1WD1WD1WD1WD1WD1WD1",
    "WD1WD1WD1WD1WD1WD1WD1WD1",
    "WD2WD2WD2WD2WD2WD2WD2WD2",
    "WD2WD2WD2WD2WD2WD2WD2WD2"
];

const TREE_SPRITE = [
    "........GG........",
    "......GGGGGG......",
    "....GGGGGGGGGG....",
    "...GGGGGGGGGGGG...",
    "..GGGGGGGGGGGGGG..",
    "..GGGGGGGGGGGGGG..",
    "...GGGGGGGGGGGG...",
    ".....GGGGGGGG.....",
    "........TT........",
    "........TT........",
    "........TT........",
    "........TT........"
];

const ROCK_SPRITE = [
    "....SSSS....",
    "..SSSSSSSS..",
    ".SSSSSSSSSS.",
    "SSSSSSSSSSSS",
    "SSSSSSSSSSSS",
    ".SSSSSSSSSS.",
    "..SSSSSSSS.."
];

// Função Mágica que desenha um Sprite na tela
function drawSprite(ctx, sprite, x, y, scale, palette) {
    for (let row = 0; row < sprite.length; row++) {
        for (let col = 0; col < sprite[row].length; col++) {
            const pixel = sprite[row][col];
            if (pixel === '.') continue; // Transparente
            
            // Se for um caractere duplo (ex: 'WD1'), precisamos lidar com isso
            // Mas para simplificar, estamos usando 1 caractere por pixel
            let color = palette[pixel];
            if (!color) {
                // Mapeamento manual para os sprites que usei
                if (pixel === 'W') color = PALETTE.W1;
                if (pixel === 'G') color = PALETTE.G3;
                if (pixel === 'T') color = PALETTE.WD3;
                if (pixel === 'S') color = '#7a7a7a';
                if (pixel === 'R') color = PALETTE.R2;
                if (pixel === 'D') color = PALETTE.WD2;
                if (pixel === 'H') color = PALETTE.H1;
                if (pixel === 'P') color = PALETTE.P1;
                if (pixel === 'C') color = PALETTE.C1;
                if (pixel === '1') color = palette['1'];
            }
            
            ctx.fillStyle = color;
            ctx.fillRect(x + col * scale, y + row * scale, scale, scale);
        }
    }
}

// Como as strings de cima usam 3 caracteres, vou criar uma função de desenho mais inteligente
function drawAdvancedSprite(ctx, sprite, x, y, scale, palette) {
    for (let row = 0; row < sprite.length; row++) {
        const line = sprite[row];
        // Como as cores são de 2-3 letras, vou iterar de 3 em 3 caracteres
        for (let col = 0; col < line.length; col += 3) {
            const pixel = line.substring(col, col + 3);
            if (pixel === '...' || pixel === '   ') continue;
            
            const color = palette[pixel];
            if (color) {
                ctx.fillStyle = color;
                // Multiplicamos por (col/3) para compensar o tamanho da string
                ctx.fillRect(x + (col / 3) * scale, y + row * scale, scale, scale);
            }
        }
    }
}

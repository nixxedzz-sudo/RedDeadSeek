// ==========================================
// lighting.js - Iluminação Ambiente (v0.7)
// ==========================================

function drawLighting(ctx, camX, camY, playerX, playerY) {
    // Cria uma camada de escuridão (vinheta)
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 100,
        canvas.width / 2, canvas.height / 2, canvas.width
    );
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.6)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Simula um "sol poente" com gradiente quente no topo
    const sunGradient = ctx.createLinearGradient(0, 0, 0, canvas.height / 3);
    sunGradient.addColorStop(0, 'rgba(255, 150, 50, 0.15)');
    sunGradient.addColorStop(1, 'rgba(255, 150, 50, 0)');
    
    ctx.fillStyle = sunGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height / 3);
}

const canvas = document.getElementById("chartCanvas");
const ctx = canvas.getContext("2d");

// Haute résolution pour éviter la pixelisation
canvas.width = 800;
canvas.height = 300;

// === Données ===
const values = [45, 60, 75, 50, 85, 95];
const labels = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"];

let progress = 0;

// Dégradé sous la courbe
const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
gradient.addColorStop(0, "rgba(74, 144, 226, 0.5)");
gradient.addColorStop(1, "rgba(74, 144, 226, 0)");

function drawSmoothChart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 60;
    const stepX = (canvas.width - padding * 2) / (values.length - 1);

    // =========================================
    //           AXE Y (ORDONNÉES)
    // =========================================
    const yMax = 100;      // Valeur maximum à afficher
    const steps = 5;       // Nombre de divisions

    ctx.font = "13px Arial";
    ctx.fillStyle = "#999";
    ctx.strokeStyle = "rgba(0,0,0,0.1)";
    ctx.lineWidth = 1;

    for (let i = 0; i <= steps; i++) {
        const value = yMax - (i * (yMax / steps));
        const y = canvas.height - (value * 2 * progress);

        // Texte
        ctx.fillText(value, 20, y + 4);

        // Ligne horizontale discrète
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - 20, y);
        ctx.stroke();
    }

    // =========================================
    //           COURBE LISSEE BEZIER
    // =========================================
    ctx.beginPath();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#4A90E2";
    ctx.shadowColor = "rgba(0,0,0,0.2)";
    ctx.shadowBlur = 10;

    function getY(val) {
        return canvas.height - val * 2 * progress;
    }

    ctx.moveTo(padding, getY(values[0]));

    for (let i = 0; i < values.length - 1; i++) {
        const x1 = padding + i * stepX;
        const x2 = padding + (i + 1) * stepX;

        const y1 = getY(values[i]);
        const y2 = getY(values[i + 1]);

        const cp1 = x1 + stepX * 0.5;
        const cp2 = x2 - stepX * 0.5;

        ctx.bezierCurveTo(cp1, y1, cp2, y2, x2, y2);
    }

    ctx.stroke();
    ctx.shadowBlur = 0;

    // =========================================
    //          ZONE GRADIENT SOUS COURBE
    // =========================================
    ctx.beginPath();
    ctx.moveTo(padding, canvas.height);

    for (let i = 0; i < values.length; i++) {
        const x = padding + i * stepX;
        const y = getY(values[i]);
        ctx.lineTo(x, y);
    }

    ctx.lineTo(canvas.width - padding, canvas.height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // =========================================
    //               POINTS
    // =========================================
    for (let i = 0; i < values.length; i++) {
        const x = padding + i * stepX;
        const y = getY(values[i]);

        // Cercle extérieur bleu
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#4A90E2";
        ctx.fill();

        // Petit point blanc au centre
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
    }

    // =========================================
    //              AXE X (labels mois)
    // =========================================
    ctx.fillStyle = "#777";
    ctx.font = "14px Arial";

    for (let i = 0; i < labels.length; i++) {
        const x = padding + i * stepX - 10;
        ctx.fillText(labels[i], x, canvas.height - 10);
    }

    // =========================================
    //               ANIMATION
    // =========================================
    if (progress < 1) {
        progress += 0.015;
        requestAnimationFrame(drawSmoothChart);
    }
}

drawSmoothChart();

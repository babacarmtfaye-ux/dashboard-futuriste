const canvasMini = document.getElementById("miniChart");
const ctxMini = canvasMini.getContext("2d");

canvasMini.width = 500;
canvasMini.height = 200;

const valuesMini = [20, 35, 30, 50, 60, 75];

ctxMini.lineWidth = 3;
ctxMini.strokeStyle = "#4A90E2";
ctxMini.beginPath();

for (let i = 0; i < valuesMini.length; i++) {
    const x = 40 + i * 70;
    const y = 180 - valuesMini[i] * 2;

    if (i === 0) ctxMini.moveTo(x, y);
    else ctxMini.lineTo(x, y);
}

ctxMini.stroke();

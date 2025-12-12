const barCanvas = document.getElementById("chartBars");
const ctx2 = barCanvas.getContext("2d");

const barValues = [70, 85, 95, 60];
const barLabels = ["T1", "T2", "T3", "T4"];

barValues.forEach((value, i) => {
    const x = 80 + i * 140;
    const height = value * 2;

    ctx2.fillStyle = "#4A90E2";
    ctx2.fillRect(x, 250 - height, 80, height);

    ctx2.fillStyle = "#aaa";
    ctx2.fillText(barLabels[i], x + 25, 270);
});

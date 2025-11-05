let allergies = [
  { name: "Shellfish", count: 8.4, color: "red" },
  { name: "Milk", count: 6.2, color: "orange" },
  { name: "Peanut", count: 6.2, color: "yellow" },
  { name: "Tree nuts", count: 3.9, color: "green" },
  { name: "Egg", count: 2.7, color: "blue" },
  { name: "Fin fish", count: 2.7, color: "purple" },
  { name: "Wheat", count: 2.4, color: "pink" },
  { name: "Soy", count: 1.9, color: "aqua" },
  { name: "Sesame", count: 0.7, color: "gray" },
];

function setup() {
  createCanvas(500, 400);
  textAlign(CENTER, CENTER);
  noLoop(); // draw once
}

function draw() {
  background(240);
  textSize(12);

  let maxCount = max(allergies.map(d => d.count));

  for (let i = 0; i < allergies.length; i++) {
    let a = allergies[i];
    fill(a.color);
    stroke(100);
    strokeWeight(2);

    // map count (millions) to bar height
    let h = map(a.count, 0, maxCount, 0, 250);
    let x = 40 + i * 50;
    let y = height - h - 30;

    rect(x, y, 30, h);

    // labels
    noStroke();
    fill(0);
    text(a.name, x + 15, height - 15);
    text(a.count + "M", x + 15, y - 10);
  }

  // title
  textSize(14);
  fill(50);
  text("Estimated U.S. Food Allergies (2018–2024)", width / 2, 20);

  // show message
  fill(120);
  textSize(16);
  text("Saving in 2 seconds...", width / 2, height / 2);

  // ⏰ auto-save after 2 seconds
  setTimeout(() => {
    saveCanvas('food-allergy-chart', 'png');
  }, 2000);
}
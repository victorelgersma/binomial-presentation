let rows = 7;
let cellSize = 50;

let stage = 0;
let animating = false;

let moveProgress = 0;
let zeroProgress = 0;
let topProgress = 0;

let nextBtn;
let resetBtn;

function setup() {
  createCanvas(900, 900);
  textAlign(CENTER, CENTER);
  textSize(14);

  nextBtn = createButton("Move Triangle");
  nextBtn.position(20, 20);
  nextBtn.mousePressed(nextStage);
  stylePrimary(nextBtn);

  resetBtn = createButton("Reset");
  resetBtn.position(160, 20);
  resetBtn.mousePressed(resetAnimation);
  styleSecondary(resetBtn);
}

function nextStage() {
  if (stage < 3 && !animating) {
    animating = true;
  }
}

function resetAnimation() {
  stage = 0;
  animating = false;
  moveProgress = 0;
  zeroProgress = 0;
  topProgress = 0;
  updateButtonLabel();
}

function draw() {
  background(247);

  if (animating) {
    if (stage === 0) {
      moveProgress += 0.02;
      if (moveProgress >= 1) finishStage();
    }
    else if (stage === 1) {
      zeroProgress += 0.02;
      if (zeroProgress >= 1) finishStage();
    }
    else if (stage === 2) {
      topProgress += 0.02;
      if (topProgress >= 1) finishStage();
    }
  }

  let totalRows = rows + 1;

  // i represents the original row in Pascal's triangle
  // j represents the position within that row
  for (let i = 0; i < totalRows; i++) {
    for (let j = 0; j < totalRows; j++) {

      let value;
      let alpha = 255;

      // Logic for values based on current matrix structure
      if (i === 0) {
        value = (-1) ** j;
        alpha = 255 * topProgress;
      } else if (j <= i - 1) {
        value = binomial(i - 1, j);
      } else {
        value = 0;
        alpha = 255 * zeroProgress;
      }

      /* --- COORDINATE TRANSFORMATION --- */

      // 1. Initial State: Sideways Triangle (Peak at Left)
      // We swap X and Y logic.
      // X depends on the row depth (i), Y depends on the position in row (j)
      let triangleX = 150 + i * cellSize;
      let triangleY = height / 2 + (j - (i - 1) / 2) * cellSize;

      // 2. Target State: Square Matrix (Pascal 1s at the Top)
      // Here, the 'i' (row index) becomes the column, and 'j' becomes the row.
      let squareX = 150 + i * cellSize;
      let squareY = 150 + j * cellSize;

      // Lerp between the sideways triangle and the top-aligned matrix
      let x = lerp(triangleX, squareX, moveProgress);
      let y = lerp(triangleY, squareY, moveProgress);

      if (i === 0) {
        // Extrapolated row styling
        textStyle(BOLD);
        textSize(20);
        fill(200, 40, 40, alpha);  // strong highlight color
      } else {
        textStyle(NORMAL);
        textSize(14);
        fill(20, 30, 60, alpha);
      }

      text(value, x, y);
    }
  }
}

function finishStage() {
  animating = false;
  stage++;
  updateButtonLabel();
}

function updateButtonLabel() {
  if (stage === 0) nextBtn.html("Move Triangle");
  else if (stage === 1) nextBtn.html("Add Zeros");
  else if (stage === 2) nextBtn.html("Extrapolate");
  else nextBtn.html("Complete");
}

function binomial(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;

  let result = 1;
  for (let i = 1; i <= k; i++) {
    result *= (n - (k - i));
    result /= i;
  }
  return result;
}

function stylePrimary(btn) {
  btn.style("padding", "10px 18px");
  btn.style("border", "none");
  btn.style("border-radius", "8px");
  btn.style("background", "#2c3e50");
  btn.style("color", "white");
  btn.style("font-size", "14px");
  btn.style("cursor", "pointer");
  btn.style("box-shadow", "0 4px 10px rgba(0,0,0,0.15)");
}

function styleSecondary(btn) {
  btn.style("padding", "10px 18px");
  btn.style("border", "1px solid #2c3e50");
  btn.style("border-radius", "8px");
  btn.style("background", "white");
  btn.style("color", "#2c3e50");
  btn.style("font-size", "14px");
  btn.style("cursor", "pointer");
}
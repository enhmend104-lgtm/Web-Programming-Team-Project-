// --- Canvas тохиргоо ---
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// --- Оноо ---
let score = 0;

// --- Paddle (самбар) ---
const paddle = {
  x: 190,
  y: 370,
  width: 100,
  height: 12,
  color: "#4fc3f7"
};

// --- Бөмбөг ---
const ball = {
  x: 240,
  y: 355,
  radius: 8,
  speedX: 4,
  speedY: -4,
  color: "#ffffff",
  moving: false
};

// --- Тоосго тохиргоо ---
const brickRowCount = 4;
const brickColCount = 10;
const brickWidth = 42;
const brickHeight = 16;
const brickPadding = 4;
const brickOffsetTop = 30;
const brickOffsetLeft = 9;

const rowColors = ["#ef5350", "#ff9800", "#ffee58", "#66bb6a"];

// --- Тоосго үүсгэх ---
const bricks = [];

for (let row = 0; row < brickRowCount; row++) {
  bricks[row] = [];
  for (let col = 0; col < brickColCount; col++) {
    bricks[row][col] = {
      x: 0,
      y: 0,
      alive: true
    };
  }
}

// --- Mouse удирдлага ---
canvas.addEventListener("mousemove", function(e) {
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  paddle.x = mouseX - paddle.width / 2;

  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + paddle.width > canvas.width) paddle.x = canvas.width - paddle.width;
});

// --- Click дарахад бөмбөг эхэлнэ ---
canvas.addEventListener("click", function() {
  if (!ball.moving) {
    ball.moving = true;
    document.getElementById("message").textContent = "";
  }
});

// --- Тоосго зурах ---
function drawBricks() {
  for (let row = 0; row < brickRowCount; row++) {
    for (let col = 0; col < brickColCount; col++) {
      const brick = bricks[row][col];

      if (!brick.alive) continue;

      brick.x = brickOffsetLeft + col * (brickWidth + brickPadding);
      brick.y = brickOffsetTop + row * (brickHeight + brickPadding);

      ctx.fillStyle = rowColors[row];
      ctx.fillRect(brick.x, brick.y, brickWidth, brickHeight);
    }
  }
}

// --- Paddle зурах ---
function drawPaddle() {
  ctx.fillStyle = paddle.color;
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}

// --- Бөмбөг зурах ---
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = ball.color;
  ctx.fill();
  ctx.closePath();
}

// --- Оноо шинэчлэх ---
function updateScore() {
  document.getElementById("score").textContent = "Оноо: " + score;
}

// --- Тоосготой мөргөлдөх ---
function checkBrickCollision() {
  for (let row = 0; row < brickRowCount; row++) {
    for (let col = 0; col < brickColCount; col++) {
      const brick = bricks[row][col];

      if (!brick.alive) continue;

      const hitX = ball.x > brick.x && ball.x < brick.x + brickWidth;
      const hitY = ball.y > brick.y && ball.y < brick.y + brickHeight;

      if (hitX && hitY) {
        ball.speedY = -ball.speedY;
        brick.alive = false;
        score += 10;
        updateScore();
      }
    }
  }
}

// --- Бөмбөг хөдөлгөх ---
function moveBall() {
  if (!ball.moving) {
    ball.x = paddle.x + paddle.width / 2;
    ball.y = paddle.y - ball.radius - 2;
    return;
  }

  ball.x += ball.speedX;
  ball.y += ball.speedY;

  // Зүүн/баруун хана
  if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width) {
    ball.speedX = -ball.speedX;
  }

  // Дээд хана
  if (ball.y - ball.radius < 0) {
    ball.speedY = -ball.speedY;
  }

  // Paddle-тэй мөргөлдөх
  const hitPaddleX = ball.x > paddle.x && ball.x < paddle.x + paddle.width;
  const hitPaddleY = ball.y + ball.radius > paddle.y && ball.y < paddle.y + paddle.height;

  if (hitPaddleX && hitPaddleY) {
    ball.speedY = -Math.abs(ball.speedY);
  }

  // Доороос гарвал дуусна
  if (ball.y - ball.radius > canvas.height) {
    document.getElementById("message").textContent = "💀 Дууслаа! F5 дарж дахин тоглоорой.";
    ball.moving = false;
    ball.speedX = 0;
    ball.speedY = 0;
  }
}

// --- Ялалт шалгах ---
function checkWin() {
  for (let row = 0; row < brickRowCount; row++) {
    for (let col = 0; col < brickColCount; col++) {
      if (bricks[row][col].alive) return;
    }
  }
  document.getElementById("message").textContent = "🎉 Ялалт! Оноо: " + score;
  ball.moving = false;
}

// --- Game loop ---
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBricks();
  drawPaddle();
  drawBall();

  moveBall();
  checkBrickCollision();
  checkWin();

  requestAnimationFrame(gameLoop);
}

// --- Эхлүүлэх ---
gameLoop();
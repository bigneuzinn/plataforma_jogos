document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('game');
    const ctx = canvas.getContext('2d');
    const scoreDisplay = document.getElementById('score');
    const startBtn = document.getElementById('start');
    
    const bird = {
        x: 50,
        y: canvas.height / 2,
        radius: 15,
        velocity: 0,
        gravity: 0.5,
        jump: -10,
        color: '#ff0'
    };
    
    const pipes = [];
    let score = 0;
    let gameSpeed = 2;
    let isGameOver = true;
    let animationId;
    let frames = 0;
    
    function init() {
        bird.y = canvas.height / 2;
        bird.velocity = 0;
        pipes.length = 0;
        score = 0;
        scoreDisplay.textContent = `Pontuação: ${score}`;
        isGameOver = false;
        startBtn.textContent = 'Reiniciar';
        
        if (!animationId) {
            gameLoop();
        }
    }
    
    function createPipe() {
        const gap = 150;
        const minHeight = 50;
        const maxHeight = canvas.height - gap - minHeight;
        const height = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
        
        pipes.push({
            x: canvas.width,
            width: 50,
            topHeight: height,
            bottomHeight: canvas.height - height - gap,
            gap,
            color: '#0a0',
            passed: false
        });
    }
    
    function drawBird() {
        ctx.beginPath();
        ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
        ctx.fillStyle = bird.color;
        ctx.fill();
    }
    
    function drawPipes() {
        pipes.forEach(pipe => {
            // Pipe top
            ctx.fillStyle = pipe.color;
            ctx.fillRect(pipe.x, 0, pipe.width, pipe.topHeight);
            
            // Pipe bottom
            ctx.fillRect(pipe.x, canvas.height - pipe.bottomHeight, pipe.width, pipe.bottomHeight);
        });
    }
    
    function update() {
        // Bird physics
        bird.velocity += bird.gravity;
        bird.y += bird.velocity;
        
        // Generate pipes
        if (frames % 100 === 0) {
            createPipe();
        }
        
        // Move pipes
        pipes.forEach(pipe => {
            pipe.x -= gameSpeed;
            
            // Check collision
            if (
                bird.x + bird.radius > pipe.x && 
                bird.x - bird.radius < pipe.x + pipe.width && 
                (bird.y - bird.radius < pipe.topHeight || 
                 bird.y + bird.radius > canvas.height - pipe.bottomHeight)
            ) {
                gameOver();
            }
            
            // Score
            if (!pipe.passed && bird.x > pipe.x + pipe.width) {
                pipe.passed = true;
                score++;
                scoreDisplay.textContent = `Pontuação: ${score}`;
            }
        });
        
        // Remove off-screen pipes
        while (pipes.length > 0 && pipes[0].x + pipes[0].width < 0) {
            pipes.shift();
        }
        
        // Check boundaries
        if (bird.y + bird.radius > canvas.height || bird.y - bird.radius < 0) {
            gameOver();
        }
    }
    
    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw elements
        drawBird();
        drawPipes();
    }
    
    function gameLoop() {
        if (isGameOver) return;
        
        update();
        draw();
        frames++;
        
        animationId = requestAnimationFrame(gameLoop);
    }
    
    function gameOver() {
        isGameOver = true;
        cancelAnimationFrame(animationId);
        animationId = null;
        alert(`Game Over! Sua pontuação: ${score}`);
    }
    
    function handleJump() {
        if (isGameOver) return;
        bird.velocity = bird.jump;
    }
    
    canvas.addEventListener('click', handleJump);
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            handleJump();
        }
    });
    
    startBtn.addEventListener('click', init);
});
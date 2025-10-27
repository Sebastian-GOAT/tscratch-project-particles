import { canvas, Engine, Rectangle, Text } from 'tscratch';
import Particle from './Particle.ts';

const engine = Engine.init();
engine.setMaxFramesPerSecond(60);

// Changable values
const particleCount = 12;
const force = 3;
const gravity = -0.2;
const energyLoss = 0.99;

const particles: Particle[] = [];
let wasMouseDown = false;

// Watermark
new Text({
    content: 'Made with TScratch',
    x: -canvas.width / 2 + 5,
    y: canvas.height / 2 - 5,
    align: 'left',
    baseline: 'top'
}).draw(); // Only with Text

// Loop
engine.setLoop('main', () => {

    const { mouseDown } = engine;

    // If clicked
    if (mouseDown && !wasMouseDown) {

        const { mouseX, mouseY } = engine;

        // Create `n` particles all around the mouse
        for (let i = 0; i < particleCount; i++) {

            // Calculate its direction
            const dir = i * 360 / particleCount;
            // Random color
            const r = engine.pickRandom(0, 255);
            const g = engine.pickRandom(0, 255);
            const b = engine.pickRandom(0, 255);

            // New particle
            particles.push(new Particle({
                x: mouseX,
                y: mouseY,
                vX: engine.cos(dir) * force,
                vY: engine.sin(dir) * force,
                dir,
                radius: 4,
                gravity,
                energyLoss,
                color: `rgb(${r}, ${g}, ${b})`,
                particlesArray: particles
            }));
        }
    }

    // Update particle positions
    for (const particle of particles)
        particle.update();

    wasMouseDown = mouseDown;
});
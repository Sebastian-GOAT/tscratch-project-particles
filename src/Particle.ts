import { canvas, Engine, Oval, type OvalOptions } from 'tscratch';

interface ParticleOptions extends OvalOptions {
    radius?: number;
    vX?: number;
    vY?: number;
    gravity?: number;
    energyLoss?: number;
    particlesArray?: Particle[];
}

export default class Particle extends Oval {

    public radius: number;
    public vX: number;
    public vY: number;
    public gravity: number;
    public energyLoss: number;
    public particlesArray: Particle[];

    public update() {
        // Update the velocity vector
        this.vX *= this.energyLoss;
        this.vY += this.gravity;

        // Update the position
        this.changeX(this.vX);
        this.changeY(this.vY);

        // If it falls out of the canvas
        if (this.y - this.radius < -canvas.height / 2) {
            const index = this.particlesArray.indexOf(this);

            if (index !== -1)
                this.particlesArray.splice(index, 1);

            const engine = Engine.init();
            engine.removeSprite(this);
            engine.refresh();
        }
    }

    constructor(options?: ParticleOptions) {
        super(options);
        this.vX = options?.vX ?? 0;
        this.vY = options?.vY ?? 0;
        this.gravity = options?.gravity ?? -0.8;
        this.energyLoss = options?.energyLoss ?? 0.9;
        this.radius = options?.radius ?? 25;
        this.radA = this.radius;
        this.radB = this.radius;
        this.particlesArray = options?.particlesArray ?? [];
    }
}
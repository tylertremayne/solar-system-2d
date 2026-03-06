
const space = document.getElementById("space")
const ctx = space.getContext("2d")

space.height = window.innerHeight
space.width = window.innerWidth




class Planet{
    constructor(options){
        this.centerX = options.centerX
        this.centerY = options.centerY

        this.radiusX = options.radiusX
        this.radiusY = options.radiusY

        this.size = options.size
        this.speed = options.speed

        this.color = options.color

        this.angle = options.angle || 0


    }

    update(){
        this.angle += this.speed
    }

    getPosition(){
        return{
            x: centerX + this.radiusX * Math.cos(this.angle),
            y: centerY + this.radiusY * Math.sin(this.angle)
        }
    }
    
    drawPlanet(ctx){
        const position = this.getPosition()
        ctx.beginPath()
        ctx.arc(position.x, position.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()
    }

    drawOrbit(ctx){
        ctx.beginPath()
        ctx.ellipse(this.centerX, this.centerY, this.radiusX, this.radiusY, 0, 0, Math.PI * 2)
        ctx.strokeStyle = "white"
        ctx.stroke()
    }
}

const centerX = space.width / 2
const centerY = space.height / 2



function animate(){
    ctx.clearRect(0, 0, space.width, space.height)
    
    
    for (let i = 0; i < 200; i++) {
        ctx.fillStyle = "white"
        ctx.fillRect(
            Math.random() * space.width,
            Math.random() * space.height,
            1,
            1
        )
    }

    requestAnimationFrame(animate)
}

animate()

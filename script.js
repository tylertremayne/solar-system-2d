
const space = document.getElementById("space")
const ctx = space.getContext("2d")

space.height = 2000
space.width = 2000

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

class Star{
    constructor(){
        this.x = Math.random() * space.width
        this.y = Math.random() * space.height
        this.size = Math.random() * 2
        this.opacity = Math.random()
    }

    drawStar(ctx){
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = "white"
        ctx.fillStyle = `rgba 255, 255, 255, ${this.opacity}`
        ctx.fill()
    }
}

const centerX = space.width / 2
const centerY = space.height / 2

const stars = []

for (let i = 0; i < 300; i++) {
    stars.push(new Star())
}

const planets = []

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:0,
    radiusY:0,
    size:45,
    color:"Yellow",
    speed:0.01
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:200,
    radiusY:100,
    size:10,
    color:"Grey",
    speed:0.01
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:250,
    radiusY:150,
    size:12,
    color:"yellow",
    speed:0.015
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:300,
    radiusY:200,
    size:15,
    color:"Green",
    speed:0.0172
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:325,
    radiusY:250,
    size:12,
    color:"red",
    speed:0.01
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:400,
    radiusY:300,
    size:20,
    color:"Brown",
    speed:0.018
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:450,
    radiusY:350,
    size:17,
    color:"Salmon",
    speed:0.01
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:550,
    radiusY: 375,
    size:12,
    color:"violet",
    speed:0.02
}))

planets.push(new Planet({
    centerX,
    centerY, 
    radiusX:600,
    radiusY:450,
    size:10,
    color:"Blue",
    speed:0.018
}))

function animate(){
    ctx.clearRect(0, 0, space.width, space.height)
    
    
    stars.forEach(star => {
        star.drawStar(ctx)
    })

    planets.forEach(planet =>{
        planet.update()
        planet.drawOrbit(ctx)
        planet.drawPlanet(ctx)
    })

    requestAnimationFrame(animate)
}

animate()

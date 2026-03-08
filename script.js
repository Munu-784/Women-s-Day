const canvas = document.getElementById("videoCanvas")
const ctx = canvas.getContext("2d")

const photoInput = document.getElementById("photoInput")
const startBtn = document.getElementById("startBtn")
const resultVideo = document.getElementById("resultVideo")

let images=[]
let hearts=[]
let startTime

/* Women’s Day Special Messages */

const messages=[

"To my sister, my forever friend, I celebrate you today",

"Keep shining, keep smiling, keep being unstoppable",

"Your spirit is fearless and inspiring, happy Women's Day",

"When in need of inspiration and grit to stand up, I look towards you, my sister",

"You are not just my sister, but my inspiration",

"Your laughter lights up the darkest days",

"Having you as my sister is the greatest blessing of my life",

"Sisters by chance, best friends by choice",

"No one understands me like you do",

"To my superwoman, you and your work are an inspiration to all the young women out there"

]

let image = []

const imagePaths = [
"images/photo1.jpg",
"images/photo2.jpg"
]

imagePaths.forEach(path=>{
let img = new Image()
img.src = path
images.push(img)
})

function createHeart(){

hearts.push({
x:Math.random()*900,
y:500,
size:20+Math.random()*20,
speed:1+Math.random()*2
})

}

function draw(){

ctx.clearRect(0,0,900,500)

/* Title */

ctx.fillStyle="white"
ctx.font="48px Georgia"
ctx.shadowColor="pink"
ctx.shadowBlur=25
ctx.fillText("Happy Women's Day 💐",260,60)

let time=(Date.now()-startTime)/500

/* Photo Slideshow */

let photoIndex=Math.floor(time/3)%images.length

if(images.length>0){

let img=images[photoIndex]

ctx.drawImage(img,350,120,250,250)

}

/* Message Animation */

let messageIndex=Math.floor(time/4)%messages.length

ctx.font="26px Georgia"
ctx.fillStyle="gold"

/* glowing text */

ctx.shadowColor = "white"
ctx.shadowBlur = 20

wrapText("✨ " + messages[messageIndex] + " ✨",150,380,600,35)

ctx.shadowBlur = 0

/* Hearts */

ctx.fillStyle="red"

hearts.forEach(h=>{
ctx.font=h.size+"px Arial"
ctx.fillText("💖",h.x,h.y)
h.y-=h.speed
})

requestAnimationFrame(draw)

}

function wrapText(text,x,y,maxWidth,lineHeight){

let words=text.split(" ")
let line=""

for(let n=0;n<words.length;n++){

let testLine=line+words[n]+" "
let metrics=ctx.measureText(testLine)
let testWidth=metrics.width

if(testWidth>maxWidth && n>0){

ctx.fillText(line,x,y)
line=words[n]+" "
y+=lineHeight

}else{

line=testLine

}

}

ctx.fillText(line,x,y)

}

setInterval(createHeart,500)

startBtn.onclick=function(){

startTime=Date.now()

draw()

const stream=canvas.captureStream(30)

const recorder=new MediaRecorder(stream)

let chunks=[]

recorder.ondataavailable=e=>{
chunks.push(e.data)
}

recorder.onstop=()=>{

const blob=new Blob(chunks,{type:"video/webm"})
const url=URL.createObjectURL(blob)

resultVideo.src=url
resultVideo.play()

}

recorder.start()

setTimeout(()=>{
recorder.stop()
},40000)

}
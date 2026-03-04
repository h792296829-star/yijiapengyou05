
const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static("public"))

function ruleReply(msg){

msg = msg.toLowerCase()

if(msg.includes("hello") || msg.includes("hi")){
return "Hey! Nice to see you."
}

if(msg.includes("sad")){
return "I'm here for you. Want to talk about it?"
}

if(msg.includes("happy")){
return "That's awesome!"
}

if(msg.includes("tired")){
return "Maybe take a short break and relax."
}

return "Tell me more about that."
}

app.post("/chat",(req,res)=>{

const msg=req.body.message || ""

const reply=ruleReply(msg)

res.json({reply})

})

const PORT=3000

app.listen(PORT,()=>{
console.log("Server running on http://localhost:"+PORT)
})

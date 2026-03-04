
async function send(){

let input=document.getElementById("input")
let chat=document.getElementById("chat")

let msg=input.value

if(!msg) return

chat.innerHTML += "<div class='user'><b>You:</b> "+msg+"</div>"

const res=await fetch("/chat",{
method:"POST",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify({message:msg})
})

const data=await res.json()

chat.innerHTML += "<div class='bot'><b>Friend:</b> "+data.reply+"</div>"

input.value=""

chat.scrollTop=chat.scrollHeight
}

const chat = document.getElementById("chat");
const input = document.getElementById("message");
const sendBtn = document.getElementById("send-btn");


function addMessage(text, sender){

    const wrap = document.createElement("div");
    wrap.className = "msg from-" + sender;


    const tag = document.createElement("div");
    tag.className = "msg-tag";

    tag.textContent =
        sender === "bot" ? "Alex" : "You";


    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";

    bubble.innerHTML = marked.parse(text);


    wrap.appendChild(tag);
    wrap.appendChild(bubble);

    chat.appendChild(wrap);

    chat.scrollTop = chat.scrollHeight;
}



async function getReply(userMessage){

    const response = await fetch(
        "http://localhost:3000/chat",
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                message:userMessage
            })
        }
    );


    const data = await response.json();


    return data.reply;

}



async function sendMessage(){


    const text = input.value.trim();


    if(!text) return;


    addMessage(text,"user");


    input.value="";


    const reply = await getReply(text);


    addMessage(reply,"bot");

}



sendBtn.addEventListener(
    "click",
    sendMessage
);



input.addEventListener(
    "keydown",
    function(e){

        if(e.key==="Enter"){
            sendMessage();
        }

    }
);



document
.getElementById("theme-switch")
.addEventListener(
"change",
function(){

    document.documentElement
    .setAttribute(
        "data-theme",
        this.checked ? "dark":"light"
    );

});



addMessage(
"Hi, I'm Alex. Ask me anything!",
"bot"
);
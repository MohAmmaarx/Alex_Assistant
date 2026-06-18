const express = require("express");
const cors = require("cors");
require("dotenv").config();

const Groq = require("groq-sdk");


const app = express();

app.use(cors());
app.use(express.json());


const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});


app.post("/chat", async (req, res)=>{

    try{

        const userMessage = req.body.message;


        const response = await client.chat.completions.create({

            model:"llama-3.1-8b-instant",

            messages:[
                {
                    role:"system",
                    content:"You are Alex Assistant. Give clear short answers."
                },
                {
                    role:"user",
                    content:userMessage
                }
            ]

        });


        res.json({

            reply: response.choices[0].message.content

        });


    }
    catch(error){

        console.log(error);

        res.status(500).json({
            error:"AI error"
        });

    }

});


app.listen(3000, ()=>{

    console.log("Server running on port 3000");

});
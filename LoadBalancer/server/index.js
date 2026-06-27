import express from 'express';
import dotenv from 'dotenv';
dotenv.config();


const app = express();



const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  console.log("Hello from server");
  res.send("Hello from server");
});

const start = () => {
    app.listen(PORT, () => {
        console.log('Server is running on port no : ', PORT);
    })
}


start();
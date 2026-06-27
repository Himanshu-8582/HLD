import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
dotenv.config();

const app = express();
app.use(express.json());

app.use('/auth', proxy('http://localhost:8001'));
app.use('/orders', proxy('http://localhost:8002'));
app.use('/products', proxy('http://localhost:8003'));

app.get("/", (req, res) => {
  res.send("API Gateway is running");
});

const start = () => {
  app.listen(process.env.PORT, () => {
    console.log(`server name ${process.env.NAME}`);
    console.log(`API Gateway is running on port ${process.env.PORT}`);
  });
};

start();

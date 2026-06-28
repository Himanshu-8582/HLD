import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
dotenv.config();

const app = express();
app.use(express.json());


// it is very necessary to use contaniner name because the gateway is running in a different container and it will not be able to access the services using localhost
app.use('/auth', proxy('http://auth-service:8001'));
app.use('/orders', proxy('http://order-service:8002'));
app.use('/products', proxy('http://product-service:8003'));

app.get("/", (req, res) => {
  res.json({ message: `API ${process.env.SERVER_NAME} is running on port ${process.env.PORT}` });
});

const start = () => {
  app.listen(process.env.PORT, () => {
    console.log(
      `API ${process.env.SERVER_NAME} is running on port ${process.env.PORT}`,
    );
  });
};

start();

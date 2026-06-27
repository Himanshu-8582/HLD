import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Product service is running' });
});

const start = () => {
    app.listen(process.env.PORT, () => {
        console.log(`server name ${process.env.NAME}`);
        console.log(`Product service is running on port ${process.env.PORT}`);
    });
}

start();
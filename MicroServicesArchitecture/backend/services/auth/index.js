import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Auth service is running' });
});

const start = () => {
    app.listen(process.env.PORT, () => {
        console.log(`server name ${process.env.NAME}`);
        console.log(`Auth service is running on port ${process.env.PORT}`);
    });
}


start();
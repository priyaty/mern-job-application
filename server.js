import express from 'express';
import cors from 'cors';
import { nanoid } from 'nanoid';
import authRouter from './routes/authRouter.js';
import mongoose from 'mongoose';
import * as dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());

app.use(express.json())

export let jobs = [
    { id: nanoid(), company: 'apple', position: 'front-end' },
    { id: nanoid(), company: 'google', position: 'back-end' },
];

// app.get('/api/v1/jobs', getJobs);
// app.post('/api/v1/jobs', postJob)

app.use('/api/v1/jobs', authRouter)

app.use("*", (req, res) => {
    res.status(404).json({ msg: 'not found' })
});

app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).json({ msg: 'something went wrong' });
});

try {
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(4000, () => {
        console.log('yeah, I am listening');
    })
} catch (error) {
    console.log(error);
    process.exit(1)
}
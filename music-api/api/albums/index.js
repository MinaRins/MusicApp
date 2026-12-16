import dotenv from 'dotenv';
import cors from 'cors';
import express from 'express';
import albumsRouter from './api/albums';
import usersRouter from './api/users';
import authenticate from './authenticate';
import './db';

dotenv.config();

const errHandler = (err, req, res, next) => {
  if(process.env.NODE_ENV === 'production') {
    return res.status(500).send(`Something went wrong!`);
  }
  res.status(500).send(`Hey!! You caught the error 👍👍. Here's the details: ${err.stack} `);
};

const app = express();
const port = process.env.PORT;

app.use(cors());

app.use(express.static('public'));

app.use(express.json());

app.use('/api/albums', authenticate, albumsRouter);

app.use('/api/users', usersRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});
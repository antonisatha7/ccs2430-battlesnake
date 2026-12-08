const express = require('express');
const { chooseBestMove } = require('./moveLogic');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8000;

app.get('/', (request, response) => {
  response.json({
    apiversion: '1',
    author: 'aathanasopoulos',
    color: '#D90429',
    head: 'default',
    tail: 'default',
  });
});

app.post('/start', (request, response) => {
  response.send('ok');
});

app.post('/move', (request, response) => {
  const nextMove = chooseBestMove(request.body);
  response.json({ move: nextMove });
});

app.post('/end', (request, response) => {
  response.send('ok');
});

app.listen(PORT, () => {
  console.log(`Battlesnake server listening on port ${PORT}`);
});
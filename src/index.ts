import express from 'express'
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!!!!!');
});
app.get('/loks', (req, res) => {
  res.send('Tvoy mama prekrasna <3');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
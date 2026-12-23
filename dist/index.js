import express from 'express';
const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.get('/', (req, res) => {
    res.send('Hello World!!!!!');
});
app.get('/loks', (req, res) => {
    res.send('Tvoy mama prekrasna <3');
});
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map
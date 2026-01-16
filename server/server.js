const express = require('express');
const app = express();
const PORT = 3000;
const cors = require('cors');

const corsOptions = {
    orgign: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeader: ['*']
};

app.use(cors(corsOptions));
app.use(express.json());

let articles = [
    { id: 0, title: 'First Article', description: 'This is the description of the first article.', content: 'This is full text of the first article.' },
    { id: 1, title: 'Second Article', description: 'This is the description of the second article.', content: 'This is full text of the second article.' }
];

app.get('/api/articles/:id', (req, res) => {
    const articleId = parseInt(req.params.id);
    const article = articles.find(a => a.id === articleId);

    if(article) {
        res.json(article);
    } else {
        res.status(404).json({message: "Article not found"});
    }
});

app.put('/api/articles/:id', (req, res) => {
    const articleId = parseInt(req.params.id)
    const index = articles.findIndex(a => a.id === articleId)

    if (index!==-1) {
        articles[index] = {id:articleId, ...req.body}
        res.json(articles[index]);
    } else {
        res.status(404).json({message: "Article not found"})
    }
}) 

app.get('/api/articles', (req, res) => {
    res.json(articles);
});

app.delete('/api/articles/:id', (req, res) => { // Исправь на articles
    const idToDelete = parseInt(req.params.id);
    articles = articles.filter(a => a.id !== idToDelete);
    console.log(`Article ${idToDelete} deleted!`);
    res.status(204).send();
});

app.post('/api/articles',(req, res) => {
    const newArticle = {
        id: Date.now(),
        ...req.body
    };
    articles.push(newArticle);
    res.status(201).json(newArticle);
});

app.listen(PORT, () => {
    console.log('Server is running on http://localhost:' + PORT);
});
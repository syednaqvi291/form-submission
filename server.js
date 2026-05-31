const express = require('express');
const bodyParser =require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views',path.join(__dirname,'views'));

app.use(bodyParser.urlencoded({extended:true}));

app.get('/', (req, res) => {
    res.render('form')
});

app.post('/submit-form',(req, res) =>{
    const username = req.body.username;
    const email = req.body.email;
    console.log(`Received Data -> Name: ${username}, Email:${email}`);

    res.render('result', {name: username ,email: email});
}
);

app.listen(PORT,()=>{
    console.log(`server start at http://localhost:${PORT}`);
});
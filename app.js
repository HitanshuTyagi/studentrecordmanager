const express = require('express');
const route =require('./routes/route') ;
const app=express();
const port=3002;
const DATABASEURL=process.env.DATABASEURL || 'mongodb://localhost:27017'
const connectDB=require("./db/db");
const bodyParser = require('body-parser')


app.set('views','./views');
app.set('view engine','ejs');
app.use(bodyParser.urlencoded())

connectDB(DATABASEURL)

app.use('/',route);


app.listen(port,()=>{
    console.log(`Server is running : http://localhost:${port}`)
})
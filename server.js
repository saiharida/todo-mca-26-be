const express = require('express');
const app = express(); //function call (): [express()]
const dns = require("dns")
const mongoose = require("mongoose");
const {createTask,getTasks,deleteTask} = require("./controllers/taskController")
const cors = require("cors")

dns.setServers(["8.8.8.8","8.8.4.4"])

const MONGODB_URL = "mongodb+srv://saiharida2004_db_user:4jXgNnVAwPwexNJV@cluster0.sfcvltr.mongodb.net/"
app.use(express.json())
app.use(cors())

const PORT_NUMBER = 4000;

mongoose.connect(MONGODB_URL).then(()=>{
    console.log("Mongo connected successfully...")
}).catch((err)=>{
    console.log("Mongo connection failed!",err)
})

app.post("/create",createTask);

app.get("/",getTasks)

app.delete("/:id",deleteTask)

app.listen(PORT_NUMBER, ()=>{
    console.log('Server is running on port:',PORT_NUMBER);
})
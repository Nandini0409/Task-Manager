require('dotenv').config()
const express = require('express')
const app = express()
const PORT = process.env.PORT
const connect = require('./database/db')
const cors = require('cors')
const signup = require('./routeHandlers/signup')
const login = require('./routeHandlers/login')
const profile = require('./routeHandlers/profile')
const saveTask = require('./routeHandlers/saveTasks')
const getTask = require('./routeHandlers/getTasks')
const cookieParser = require("cookie-parser");

connect()

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json())
app.use(cookieParser())

app.post('/signup', (req, res) => { signup(req, res) })

app.post('/login', (req, res) => { login(req, res) })

app.get('/profile', (req, res) => { profile(req, res) })

app.post('/tasks', (req, res)=>{ saveTask(req, res)})

app.get(`/tasks/:id`, (req, res)=>{ 
  const id = req.params.id
  getTask(req, res, id)})

app.listen(PORT, () => {
  console.log('server started at port', PORT)
})
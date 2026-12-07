const express = require('express')
const morgan = require('morgan')
require('dotenv').config()
const helmet = require('helmet')
const connection = require('./config/db')
const limiter = require('./middlewares/ratelimit')
const globalerrors =  require('./middlewares/globalcatches')
let compression = require('compression')
const app = express()
const port =process.env.PORT || 3000

//routes
let productrouter = require('./routes/productroutes')
let userrouter = require('./routes/userroutes')
 
app.use(express.json())
app.use(morgan('combined'))
app.use(limiter)
app.use(helmet())
app.use('/',productrouter)
app.use('/api',userrouter) 
app.use(compression())
app.use(globalerrors)
app.get('/health',(req,res)=>{
    res.json({msg:"server is active 🟢"})
})

app.listen(port,()=>{
    console.log(`server is running on ${port}`)
    connection();
})
const  { createClient } = require('redis')
const express = require('express')
const app = express();
const port =3000;
app.use(express.json())
const client = createClient({
    username: 'default',
    password: process.env.REDISPASSWORD,
    socket: {
        host: process.env.REDISHOST,
        port: process.env.REDISPORT
      }
});

client.on('error', err => console.log('Redis Client Error', err));

app.post('api/addtodo', async (req, res)=>{
    await client.set('name', req.body.name)
    res.json({msg:'todo created'});

})

app.get('/api/gettodo',async (req,res)=>{
    let value =  await client.get('name')
    res.json(value)
})

app.listen(port, ()=>{
    console.log(`test server is running on port ${port}`)
})


async function useredis()
{

await client.connect();

await client.set('bike:1', 'Process 134');
const value = await client.get('bike:1');
console.log(value);
}
useredis();
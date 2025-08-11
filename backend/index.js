const express = require('express');
const path = require('path');
const cors = require('cors')

const app = express();  
const port = 3000;


app.use(cors());
app.use(express.json());
app.listen(port,()=>{
    
    console.log(`server is running at http://localhost:${port}`)

})


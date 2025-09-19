const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');
app.get('/', (req, res) => {
 res.sendFile("./views/home.html", { root: __dirname } )
})

app.listen(port, () => {
  console.log(`http://localhost:${port}/`)
})


mongoose.connect('mongodb+srv://androo2050_db_user:bLaCSZBpQx2T4yBY@devsaadat.nmhhv30.mongodb.net/?retryWrites=true&w=majority&appName=devsaadat')
    .then(() => { 
        app.listen(port, () => {
            console.log(`http://localhost:${port}/`)
        })
    })
    .catch((err) => {console.log(err)}); 

import express from 'express'

let app = express();
        const message = 'Siam AHmed'
app.get('/', (_req, res) =>{
    res.json({
        message: message,
        time: new Date()
    });
        console.log('ready')
})
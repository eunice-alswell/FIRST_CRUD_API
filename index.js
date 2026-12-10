//modules
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()

const userRoute = require('./src/routes/userRoute')

app.use(express.json())
app.use(userRoute)

app.get('/',(req,res) => {
    res.status(200).send('<h1>Hey, there!!</h1>')
})

const start = async () => {
    if (!process.env.DBLINK) {
        throw new Error('DBLINK environment variable is required')
    }

    await mongoose.connect(process.env.DBLINK, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })

    const port = process.env.PORT || 3000
    return app.listen(port, () => {
        console.info('Database is connected, server has also started!')
    })
}

if (require.main === module) {
    start().catch((error) => {
        console.error('Failed to start server:', error)
        process.exitCode = 1
    })
}

module.exports = { app, start }
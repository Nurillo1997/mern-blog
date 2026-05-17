import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import postRoutes from './routes/postRoutes.js'

// .env faylni o'qi
dotenv.config()

// MongoDB ga ulan
connectDB()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/posts', postRoutes)

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'MERN Blog API ishlamoqda!' })
})

// Serverni ishga tushir
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishlamoqda`)
})
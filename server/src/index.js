import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import postRoutes from './routes/postRoutes.js'
import authRoutes from './routes/authRoutes.js'
import commentRoutes from './routes/commentRoutes.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/posts/:postId/comments', commentRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'MERN Blog API ishlamoqda!' })
})

const PORT = process.env.PORT || 5005

// connectDB tugagandan KEYIN server ishga tushsin
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server ${PORT}-portda ishlamoqda`)
  })
})
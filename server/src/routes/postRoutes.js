import express from 'express'
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
} from '../controllers/postController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

// Public routes — hamma ko'ra oladi
router.get('/', getAllPosts)
router.get('/:id', getPostById)

// Protected routes — faqat login qilganlar
router.post('/', protect, createPost)
router.put('/:id', protect, updatePost)
router.delete('/:id', protect, deletePost)

// Like / Unlike
router.put('/:id/like', protect, toggleLike)

export default router
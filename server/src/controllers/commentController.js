import Comment from '../models/Comment.js'
import Post from '../models/Post.js'

// Post izohlarini olish
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'name')
      .sort({ createdAt: -1 })

    res.json({ success: true, data: comments })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Izoh qo'shish
export const addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId)
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post topilmadi' })
    }

    const comment = await Comment.create({
      post: req.params.postId,
      author: req.user._id,
      content: req.body.content,
    })

    await comment.populate('author', 'name')

    res.status(201).json({ success: true, data: comment })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

// Izohni o'chirish
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)

    if (!comment) {
      return res.status(404).json({ success: false, message: 'Izoh topilmadi' })
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Ruxsat yo\'q' })
    }

    await comment.deleteOne()
    res.json({ success: true, message: 'Izoh o\'chirildi' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
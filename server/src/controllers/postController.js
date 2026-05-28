import Post from '../models/Post.js'

// Barcha postlarni olish (pagination + search)
export const getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const search = req.query.search || ''

    // Search filter
    const filter = {
  isPublished: true,
  ...(search && {
    title: { $regex: search, $options: 'i' }
  }),
  // tags filter qo'shildi
  ...(req.query.tag && {
    tags: req.query.tag
  })
}

    // Jami postlar soni
    const total = await Post.countDocuments(filter)

    // Postlarni olish
    const posts = await Post.find(filter)
      .populate('author', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)

    res.json({
      success: true,
      data: posts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1,
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Bitta postni olish
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name email')

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post topilmadi' })
    }

    res.json({ success: true, data: post })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Yangi post yaratish
export const createPost = async (req, res) => {
  try {
    const { title, content, coverImage, isPublished, tags } = req.body

    const post = await Post.create({
      title,
      content,
      coverImage,
      isPublished,
      tags: tags || [],
      author: req.user._id, // auth middleware dan keladi (keyingi bosqich)
    })

    res.status(201).json({ success: true, data: post })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

// Postni yangilash
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post topilmadi' })
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Ruxsat yo\'q' })
    }

    // Faqat kerakli maydonlarni yangilash
    const { title, content, coverImage, isPublished, tags } = req.body

    if (title) post.title = title
    if (content) post.content = content
    if (coverImage !== undefined) post.coverImage = coverImage
    if (isPublished !== undefined) post.isPublished = isPublished
    if (tags !== undefined) post.tags = tags

    const updatedPost = await post.save()

    res.json({ success: true, data: updatedPost })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

// Postni o'chirish
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post topilmadi' })
    }

    // Faqat o'z postini o'chira oladi
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Ruxsat yo\'q' })
    }

    await post.deleteOne()

    res.json({ success: true, message: 'Post o\'chirildi' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Like / Unlike post
export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post topilmadi' })
    }

    const userId = req.user._id
    const isLiked = post.likes.includes(userId)

    if (isLiked) {
      // Unlike — olib tashlash
      post.likes = post.likes.filter((id) => id.toString() !== userId.toString())
    } else {
      // Like — qo'shish
      post.likes.push(userId)
    }

    await post.save()

    res.json({
      success: true,
      liked: !isLiked,
      likesCount: post.likes.length,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
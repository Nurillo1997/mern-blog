import mongoose from 'mongoose'

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Sarlavha kiritilishi shart'],
      trim: true,
      maxlength: [100, 'Sarlavha 100 ta belgidan oshmasin'],
    },
    content: {
      type: String,
      required: [true, 'Mazmun kiritilishi shart'],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    coverImage: {
      type: String,
      default: '',
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    tags: {
      type: [String],
      default: [],
},
likes: {
  type: [mongoose.Schema.Types.ObjectId],
  ref: 'User',
  default: [],
},

  },
  {
    timestamps: true, // createdAt va updatedAt avtomatik qo'shiladi
  }
)

// Saqlashdan oldin slug yaratish
postSchema.pre('save', async function () {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-')
      + '-' + Date.now()
  }
})

const Post = mongoose.model('Post', postSchema)

export default Post
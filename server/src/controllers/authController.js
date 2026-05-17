import User from '../models/User.js'
import generateToken from '../config/generateToken.js'

// Ro'yxatdan o'tish
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Email allaqachon bormi?
    const userExists = await User.findOne({ email })
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'Bu email allaqachon ro\'yxatdan o\'tgan',
      })
    }

    // Foydalanuvchi yaratish
    const user = await User.create({ name, email, password })

    // Token yaratish va javob qaytarish
    const token = generateToken(user._id)

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token,
      },
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

// Kirish
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Email va parol kiritilganmi?
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email va parol kiritilishi shart',
      })
    }

    // Foydalanuvchini topish (parol bilan birga)
    const user = await User.findOne({ email }).select('+password')
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email yoki parol noto\'g\'ri',
      })
    }

    // Parolni tekshirish
    const isMatch = await user.matchPassword(password)
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Email yoki parol noto\'g\'ri',
      })
    }

    // Token yaratish
    const token = generateToken(user._id)

    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Profil olish
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
    res.json({ success: true, data: user })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
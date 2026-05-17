import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const protect = async (req, res, next) => {
  try {
    let token

    // Header dan tokenni olish
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1]
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Kirish uchun avval tizimga kiring',
      })
    }

    // Tokenni tekshirish
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Foydalanuvchini bazadan topish
    req.user = await User.findById(decoded.id)

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Foydalanuvchi topilmadi',
      })
    }

    next()
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Token noto\'g\'ri yoki eskirgan',
    })
  }
}
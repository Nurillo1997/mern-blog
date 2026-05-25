export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Rasm tanlanmadi',
      })
    }

    res.json({
      success: true,
      data: {
        url: req.file.path,
        publicId: req.file.filename,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
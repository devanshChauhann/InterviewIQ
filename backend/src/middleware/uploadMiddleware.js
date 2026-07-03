import fs from 'fs'
import path from 'path'
import multer from 'multer'

const uploadRoot = path.resolve('uploads', 'resumes')
const maxFileSize = 5 * 1024 * 1024

fs.mkdirSync(uploadRoot, { recursive: true })

const storage = multer.diskStorage({
  destination(_request, _file, callback) {
    callback(null, uploadRoot)
  },
  filename(_request, file, callback) {
    const safeBaseName = path
      .parse(file.originalname)
      .name.replace(/[^a-z0-9_-]/gi, '-')
      .toLowerCase()
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}-${safeBaseName}.pdf`

    callback(null, uniqueName)
  },
})

function pdfFileFilter(_request, file, callback) {
  const isPdf =
    file.mimetype === 'application/pdf' && path.extname(file.originalname).toLowerCase() === '.pdf'

  if (!isPdf) {
    const error = new Error('Only PDF files are allowed.')
    error.statusCode = 400
    callback(error)
    return
  }

  callback(null, true)
}

export const uploadResume = multer({
  storage,
  fileFilter: pdfFileFilter,
  limits: {
    fileSize: maxFileSize,
  },
}).single('resume')

export function handleUploadErrors(request, response, next) {
  uploadResume(request, response, (error) => {
    if (!error) {
      next()
      return
    }

    if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
      return response.status(413).json({
        success: false,
        message: 'Resume file is too large. Maximum size is 5MB.',
      })
    }

    response.status(error.statusCode || 400).json({
      success: false,
      message: error.message || 'Resume upload failed.',
    })
  })
}

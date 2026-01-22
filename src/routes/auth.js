import express from 'express'
import { register, login, googleAuth } from '../controllers/authContor.js'
import { getBlogs } from '../controllers/authContor.js'
import  authMiddleware from '../middleware/authMiddleware.js'
const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/google', googleAuth)
router.get('/blogs',authMiddleware , getBlogs)

export default router

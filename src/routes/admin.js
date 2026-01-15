import express from 'express'
import auth from '../middleware/authMiddleware.js'
import admin from '../middleware/adminMiddleware.js'
import {getUsers, getUser, createUser, updateUser,deleteUser} from '../controllers/adminContor.js'

const router = express.Router()

router.use(auth, admin)

router.get('/users', getUsers)
router.get('/users/:id', getUser)
router.post('/users', createUser)
router.put('/users/:id', updateUser)
router.delete('/users/:id', deleteUser)

export default router

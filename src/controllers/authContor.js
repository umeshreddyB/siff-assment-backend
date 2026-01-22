import User from '../models/User.js'
import { hashPassword, comparePassword } from '../utils/password.js'
import { generateToken } from '../utils/jwt.js'
import { OAuth2Client } from 'google-auth-library'
import { Blog } from '../models/User.js'


const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)


export const register = async (req, res) => {
  const { name, email, password } = req.body

  const exists = await User.findOne({ email })
  if (exists) return res.status(400).json({ message: 'Email already exists' })

  const hashed = await hashPassword(password)
  const user = await User.create({ name, email, password: hashed })

  res.json({ token: generateToken(user) })
}


export const login = async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })
  if (!user || user.authProvider !== 'LOCAL')
    return res.status(400).json({ message: 'Invalid credentials' })

  if (user.status !== 'ACTIVE')
    return res.status(403).json({ message: 'Account inactive' })

  const match = await comparePassword(password, user.password)
  if (!match) return res.status(400).json({ message: 'Invalid credentials' })

  res.json({ token: generateToken(user) })
}

export const googleAuth = async (req, res) => {
  const { token } = req.body

  const ticket = await googleClient.verifyIdToken({
    idToken: token,
    audience: process.env.GOOGLE_CLIENT_ID
  })

  const { email, name } = ticket.getPayload()

  let user = await User.findOne({ email })

  if (!user) {
    user = await User.create({
      name,
      email,
      authProvider: 'GOOGLE'
    })
  }

  res.json({ token: generateToken(user) })
}


export const getBlogs = async (req, res) => {
  const blogs = await Blog.find()
  res.json(blogs)
}

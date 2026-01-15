import User from '../models/User.js'
import { hashPassword } from '../utils/password.js'

export const getUsers = async (req, res) => {
  const users = await User.find()
  res.json(users)
}

export const getUser = async (req, res) => {
  const user = await User.findById(req.params.id)
  res.json(user)
}

export const createUser = async (req, res) => {
  const { name, email, password, role } = req.body
  const hashed = await hashPassword(password)
  const user = await User.create({ name, email, password: hashed, role })
  res.json(user)
}

export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(user)
}

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.json({ message: 'User deleted' })
}

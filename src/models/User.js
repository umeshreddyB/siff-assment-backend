import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    role: { type: String, enum: ['ADMIN', 'USER'], default: 'USER' },
    authProvider: { type: String, enum: ['LOCAL', 'GOOGLE'], default: 'LOCAL' },
    status: { type: String, enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' }
  },
  { timestamps: true }
)

const blogs = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  }
)

export const Blog = mongoose.model('Blog', blogs);
export default mongoose.model('User', userSchema)

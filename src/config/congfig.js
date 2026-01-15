import mongoose from 'mongoose';


const connectDB = async (mongo_url) => {
  try {
    await mongoose.connect(mongo_url);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

export default connectDB;

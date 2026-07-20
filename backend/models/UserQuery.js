import mongoose from 'mongoose';

const userQuerySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false,
  },
  question: {
    type: String,
    required: true,
  },
  response: {
    type: String,
    required: true,
  },
  language: {
    type: String,
    required: true,
    enum: ['en', 'hi', 'ta', 'te', 'ml', 'kn', 'bn', 'mr'],
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const UserQuery = mongoose.model('UserQuery', userQuerySchema);
export default UserQuery;

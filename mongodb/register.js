import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true,
    trim: true
  },

  useremail: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true,
    minlength: 8
  }

}, {
  timestamps: true
});

export const Registermodel = mongoose.model("Register", registerSchema);
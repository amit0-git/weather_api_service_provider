//clients model
import mongoose from "mongoose";

// enum for signup mode
const signupMode = {
  EMAIL: "email",
  GOOGLE: "google",
  FACEBOOK: "facebook",
  APPLE: "apple",
};

const clientSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  //   email is the primary key
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: false,
  },
  // store sigup mode
  signupMode: {
    type: String,
    enum: signupMode,
    default: signupMode.EMAIL,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Client = mongoose.model("Client", clientSchema);

export default Client;

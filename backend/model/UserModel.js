const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  holdings: [{
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
    isLoss: Boolean
  }],
  positions: [{
    product: String,
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
    isLoss: Boolean
  }],
  orders: [{
    name: String,
    qty: Number,
    price: Number,
    mode: String,
    type: String,
    status: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
});

const UserModel = mongoose.model("User", userSchema);

module.exports = { UserModel };

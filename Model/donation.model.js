const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Donor name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  donationAmount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [100, 'Minimum donation amount is ₹100']
  },
  donationField: {
    type: String,
    required: true
  },
  donationDate: {
    type: String,
    required: false
  }

}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

module.exports = mongoose.model('Donation', donationSchema);
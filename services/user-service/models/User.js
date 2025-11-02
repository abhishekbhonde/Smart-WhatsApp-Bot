const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String
  },
  email: {
    type: String,
    unique: true
  },
  password: {
    type: String,
    select: false
  },
  phoneNumber: {
    type: String,
    unique: true
  },
  isPhoneVerified: {
    type: Boolean,
    default: false
  },
  preferences: {
    notificationTime: {
      type: String,
      default: '09:00'
    },
    timezone: {
      type: String,
      default: 'Asia/Kolkata'
    },
    language: {
      type: String,
      default: 'en'
    }
  },
  integrations: {
    googleCalendar: {
      connected: {
        type: Boolean,
        default: false
      },
      accessToken: String,
      refreshToken: String
    },
    notion: {
      connected: {
        type: Boolean,
        default: false
      },
      accessToken: String,
      databaseId: String
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);

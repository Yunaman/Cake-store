const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['baker', 'delivery', 'cashier', 'manager'],
    required: true
  },
  employeeId: {
    type: String,
    required: true,
    unique: true
  },
  salary: {
    type: Number,
    required: true
  },
  hireDate: {
    type: Date,
    default: Date.now
  },
  shift: {
    type: String,
    enum: ['morning', 'evening', 'night'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'on-leave', 'inactive'],
    default: 'active'
  },
  address: {
    street: String,
    city: String,
    zipCode: String
  },
  emergencyContact: {
    name: String,
    phone: String,
    relationship: String
  },
  performance: {
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5
    },
    ordersCompleted: {
      type: Number,
      default: 0
    },
    deliveriesCompleted: {
      type: Number,
      default: 0
    }
  },
  notes: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Generate employee ID automatically
staffSchema.pre('save', async function(next) {
  if (!this.employeeId) {
    const count = await mongoose.model('Staff').countDocuments();
    const rolePrefix = {
      baker: 'BK',
      delivery: 'DL',
      cashier: 'CS',
      manager: 'MG'
    };
    this.employeeId = `${rolePrefix[this.role]}${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Staff', staffSchema);

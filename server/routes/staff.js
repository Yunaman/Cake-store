const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');
const { protect, isAdmin } = require('../middleware/auth');

// @route   GET /api/staff
// @desc    Get all staff members
// @access  Admin
router.get('/', protect, isAdmin, async (req, res) => {
  try {
    const { role, status } = req.query;
    
    let query = {};
    if (role) query.role = role;
    if (status) query.status = status;
    
    const staff = await Staff.find(query).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: staff.length,
      staff
    });
  } catch (error) {
    console.error('Get staff error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/staff/:id
// @desc    Get single staff member
// @access  Admin
router.get('/:id', protect, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    
    if (!staff) {
      return res.status(404).json({ message: 'Staff member not found' });
    }
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Get staff error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/staff
// @desc    Add new staff member
// @access  Admin
router.post('/', protect, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Staff member added successfully',
      staff
    });
  } catch (error) {
    console.error('Add staff error:', error);
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/staff/:id
// @desc    Update staff member
// @access  Admin
router.put('/:id', protect, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!staff) {
      return res.status(404).json({ message: 'Staff member not found' });
    }
    
    res.json({
      success: true,
      message: 'Staff member updated successfully',
      staff
    });
  } catch (error) {
    console.error('Update staff error:', error);
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/staff/:id
// @desc    Delete staff member
// @access  Admin
router.delete('/:id', protect, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    
    if (!staff) {
      return res.status(404).json({ message: 'Staff member not found' });
    }
    
    res.json({
      success: true,
      message: 'Staff member deleted successfully'
    });
  } catch (error) {
    console.error('Delete staff error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/staff/analytics/performance
// @desc    Get staff performance analytics
// @access  Admin
router.get('/analytics/performance', protect, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.find({ isActive: true });
    
    const analytics = {
      totalStaff: staff.length,
      byRole: {
        bakers: staff.filter(s => s.role === 'baker').length,
        delivery: staff.filter(s => s.role === 'delivery').length,
        cashiers: staff.filter(s => s.role === 'cashier').length,
        managers: staff.filter(s => s.role === 'manager').length
      },
      byShift: {
        morning: staff.filter(s => s.shift === 'morning').length,
        evening: staff.filter(s => s.shift === 'evening').length,
        night: staff.filter(s => s.shift === 'night').length
      },
      topPerformers: staff
        .sort((a, b) => b.performance.rating - a.performance.rating)
        .slice(0, 5)
        .map(s => ({
          name: s.name,
          role: s.role,
          rating: s.performance.rating,
          ordersCompleted: s.performance.ordersCompleted
        }))
    };
    
    res.json({ success: true, analytics });
  } catch (error) {
    console.error('Staff analytics error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

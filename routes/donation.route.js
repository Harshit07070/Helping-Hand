const express = require('express');
const router = express.Router();
const Donation = require('../Model/donation.model.js');

router.get('/', async (req, res) => {
  const data = await Donation.find().sort({ createdAt: -1 });

  res.render('donation', { recentDonations: data });
})

// POST create new donation
router.post('/add', async (req, res) => {
  try {
    const donation = new Donation(req.body);
    const savedDonation = await donation.save();
    res.redirect('/donation');
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating donation',
      error: error.message
    });
  }
});

// GET edit donation page
router.get('/edit/:id', async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.redirect('/donation');

    res.render('editDonation', { donation });
  } catch (error) {
    res.redirect('/donation');
  }
});

// update route
router.post('/update/:id', async (req, res) => {
  try {
    await Donation.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/donation');
  } catch (error) {
    res.send('Update failed');
  }
});


// PUT update donation
router.put('/:id', async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found'
      });
    }

    res.json({
      success: true,
      message: 'Donation updated successfully',
      donation
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating donation',
      error: error.message
    });
  }
});

// DELETE donation
router.post("/delete/:id", async (req, res) => {
  try {
    await Donation.findByIdAndDelete(req.params.id);
    res.redirect("/donation");  // reload table
  } catch (error) {
    console.log(error);
    res.redirect("/donation");
  }
});


module.exports = router;
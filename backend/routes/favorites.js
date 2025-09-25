
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;
if (!uri) {
  router.use((req,res)=>res.status(400).json({message:'MONGODB_URI not set. Favorites disabled.'}));
  module.exports = router;
  return;
}

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });

const favSchema = new mongoose.Schema({
  city: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Favorite = mongoose.model('Favorite', favSchema);

router.get('/', async (req,res)=>{
  const favs = await Favorite.find().sort({createdAt:-1});
  res.json(favs);
});

router.post('/', async (req,res)=>{
  const { city } = req.body;
  if (!city) return res.status(400).json({message:'city required'});
  const exists = await Favorite.findOne({city});
  if (exists) return res.status(409).json({message:'already exists'});
  const created = await Favorite.create({city});
  res.status(201).json(created);
});

router.delete('/:id', async (req,res)=>{
  const { id } = req.params;
  await Favorite.findByIdAndDelete(id);
  res.json({ message: 'deleted' });
});

module.exports = router;

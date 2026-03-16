const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

router.post('/signup', async (req,res)=>{
  const { name, email, password } = req.body;
  if(!name||!email||!password) return res.status(400).json({error:'Missing fields'});
  const existing = await User.findOne({where:{email}});
  if(existing) return res.status(409).json({error:'Email exists'});
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({name,email,password:hashed});
  const token = jwt.sign({id:user.id}, process.env.JWT_SECRET);
  res.json({token, user:{id:user.id,name:user.name,email:user.email}});
});

router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  if(!email||!password) return res.status(400).json({error:'Missing fields'});
  const user = await User.findOne({where:{email}});
  if(!user) return res.status(404).json({error:'User not found'});
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({error:'Invalid credentials'});
  const token = jwt.sign({id:user.id}, process.env.JWT_SECRET);
  res.json({token, user:{id:user.id,name:user.name,email:user.email}});
});

module.exports = router;
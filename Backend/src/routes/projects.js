const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Project } = require('../models');

router.use(auth);

router.get('/', async (req,res)=>{
  const projects = await Project.findAll({where:{ownerId:req.user.id}});
  res.json(projects);
});

router.post('/', async (req,res)=>{
  const {title,description,link,tags} = req.body;
  if(!title) return res.status(400).json({error:'Title required'});
  const p = await Project.create({title,description,link,tags,ownerId:req.user.id});
  res.json(p);
});

router.put('/:id', async (req,res)=>{
  const p = await Project.findByPk(req.params.id);
  if(!p) return res.status(404).json({error:'Not found'});
  if(p.ownerId !== req.user.id) return res.status(403).json({error:'Forbidden'});
  await p.update(req.body);
  res.json(p);
});

router.delete('/:id', async (req,res)=>{
  const p = await Project.findByPk(req.params.id);
  if(!p) return res.status(404).json({error:'Not found'});
  if(p.ownerId !== req.user.id) return res.status(403).json({error:'Forbidden'});
  await p.destroy();
  res.json({success:true});
});

module.exports = router;
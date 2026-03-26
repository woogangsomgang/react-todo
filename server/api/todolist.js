//server > todolist.js
const express = require('express')
const {getDB} = require('../db/db_todolist');
const { ObjectId } = require('mongodb');
const todolist = express.Router();

// http://localhost:4000/todo
todolist.get('/', async (req, res) => {
  const sort = req.query.sort;
  let filter;

  switch (sort) {
    case 'a':
      filter = {};
      break;
    case 'b':
      filter = { isdone: true };
      break;
    default:
      filter = { isdone: false };
  }

  const data = await getDB().collection('todos').find(filter).toArray();
  res.send(data);
});

// http://localhost:4000/todo/completed
todolist.get('/completed', async (req, res) => {
  const data = await getDB().collection('todos').find({ isdone: true }).toArray();
  res.send(data);
});

todolist.post('/', async (req, res) => {
  try{
    const result = await getDB().collection('todos').insertOne(req.body);
    const data = {...req.body, _id:result.insertedId}
    res.send({success:true, data})
  }
  catch(err){
    res.send({success:false, msg:err.message})
  }
})

todolist.delete('/', async (req, res) => {
  const {id} = req.query;
  try{
    const result = await getDB()
                          .collection('todos')
                          .deleteOne({_id:new ObjectId(id)});    
    res.send({success:true});
  }
  catch(err){
    res.send({success:false});
  }
})

todolist.put('/state', async (req, res) => {
  const {id} = req.query;
  try{
    const result = await getDB()
    .collection('todos')
    .updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    ); 
    res.send({success:true});
  }
  catch(err){
    res.send({success:false});
  }
})


module.exports = todolist;
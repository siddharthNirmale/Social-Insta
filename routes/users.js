
const mongoose = require('mongoose');
const plm = require('passport-local-mongoose');

// Connect to MongoDB

mongoose.connect("mongodb://127.0.0.1:27017/socialDB")

const userSchema = new mongoose.Schema({
  username: String,
  name: String,
  email: String,
  password: String,
  profileImage: String,
  posts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  }],
  

});

userSchema.plugin(plm);

module.exports = mongoose.model('user', userSchema);
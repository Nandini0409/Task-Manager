const mongoose = require('mongoose')
const connectDb = ()=>{
  mongoose.connect(process.env.ATLAS_URI).then(console.log('connected to db!'))
}

module.exports = connectDb;
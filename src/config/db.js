const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://Marison:Marison@cluster0.5f3ypg5.mongodb.net/')
.then(()=>{
    console.log("Database Connected");
    
})

.catch(()=>{
    console.log("Not Connected");
    
})

module.exports = mongoose.connection
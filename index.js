const express=require('express');
const app=express();
const mongoose = require('mongoose');
const restaurantRoutes = require('./routes/restaurant.routes');
const userRoutes = require('./routes/user.routes');
const cors=require('cors')


// mongoose.connect('mongodb://127.0.0.1:27017/test'); //--local link
mongoose.connect('mongodb+srv://ajmeriunnisa877_db_user:ZZLJZto1Cd0NdbNO@cluster0.tiqhqwz.mongodb.net/')
.then(()=>{
    console.log("DB CONNECTED");
    
})
.catch((err)=>{
    console.log("DB NOT CONNECTED"); 
    console.error(err)
    
})


app.use(express.json())  //body parsing middleware

app.get("/",(req,res)=>{   //ROOT ROUTE
    res.send("Welcome to root route")
})

app.use(cors())  //CORS

restaurantRoutes(app)
userRoutes(app)

const PORT=8000
app.listen(PORT,()=>{
    console.log(`SERVER CONNECTED AT PORT:${PORT}`);
})



// ajmeriunnisa877_db_user
// ZZLJZto1Cd0NdbNO
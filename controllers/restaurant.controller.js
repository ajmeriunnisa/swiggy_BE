const RestaurantModel = require("../models/Restaurant.model");

//CREATE
async function createRestaurant(req,res){
    try{
    const {name,imageUrl,rating,cuisines,deliveryTime}=req.body;
    const newRestaurant=await RestaurantModel.create({name,imageUrl,rating,cuisines,deliveryTime}) //returns promise
    return res.status(201).json({"new Restaurant":newRestaurant})
}

catch(err){
    return res.status(500).json({"error while creating restaurant":err})

}
}


//READ
async function fetchRestaurant(req,res){
    try{
    const dataRestaurant=await RestaurantModel.find({}) //returns promise
    if(!dataRestaurant){
        return res.status(404).json({"message":"restaurants are not found"})
    }
    return res.status(200).json({dataRestaurant})
}

catch(err){
    return res.status(500).json({"error while fetching restaurant":err})
    }
}

//UPDATE
async function updateRestaurant(req,res){
    try{
        const {id}=req.params;
        const updatedRestaurant=await RestaurantModel.findByIdAndUpdate(id,req.body,{new:true})
        // console.log(updatedRestaurant);
        res.status(200).json(updatedRestaurant)
        
    }

catch(err){
    return res.status(500).json({"error while updating restaurant":err})
    }
}

//DELETE
async function deleteRestaurant(req,res){
    try{
        const {id}=req.params;
        const deletedRestaurant=await RestaurantModel.findByIdAndDelete(id)
        res.status(200).json(deletedRestaurant)     
    }

catch(err){
    return res.status(500).json({"error while updating restaurant":err})
    }
}

module.exports={createRestaurant,fetchRestaurant,updateRestaurant,deleteRestaurant}
//schema

const mongoose= require( 'mongoose');


const restaurantSchema = new mongoose.Schema({
  name:String,
  imageUrl:String,
  rating:String,
  cuisines:String,
  deliveryTime:String
});

//model
const RestaurantModel = mongoose.model('Restaurant', restaurantSchema);

//export
module.exports= RestaurantModel;
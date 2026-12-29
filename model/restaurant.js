const mongoose = require ("mongoose");

const restaurantSchema = new mongoose.Schema({
   name: {
    type: String,
    require: true

    },
    
   address: {
    type: String,
    require: true

    },

    phone: {
        type: String,
        require: true

    },

   email: {
    type: String,
    require: true,
    unique: true

    },
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
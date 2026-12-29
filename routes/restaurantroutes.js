const express = require("express");

const { getRestaurants, createRestaurant, deleteRestaurant, updateRestaurant } = require("../controller/restaurantcontroller");

const router = express.Router();

router.get("/", getRestaurants);
router.post("/", createRestaurant);
router.delete("/:id", deleteRestaurant);
router.put("/:id", updateRestaurant);

module.exports = router;
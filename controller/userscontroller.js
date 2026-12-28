const User = require("../model/users");
const bcrypt = require("bcryptjs");

const createUser = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
const user = await User.create({
  name: req.body.name,
  email: req.body.email,
  phone: req.body.phone,
  password: hashedPassword
});
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: "Could not create user" });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Could not retrieve users" });
  }
};

module.exports = { createUser, getUsers };
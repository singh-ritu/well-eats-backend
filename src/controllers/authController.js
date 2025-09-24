const { signupUser } = require("../services/authService.js");

const signup = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await signupUser(email, password);
    res.status(201).json({ message: "user created successfully", user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const user = (req, res) => {};

module.exports = { signup, user };

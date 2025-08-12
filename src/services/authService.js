const admin = require("../firebase");

const signupUser = async (email, password) => {
  try {
    const userRecord = await admin.auth().createUser({
      email,
      password,
    });
    return userRecord;
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = { signupUser };

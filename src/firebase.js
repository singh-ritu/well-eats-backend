// firebase.js
const admin = require("firebase-admin");
const serviceAccount = require("./config/serviceAccountKey.json"); // path to your JSON

// Only initialize once
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

module.exports = admin;

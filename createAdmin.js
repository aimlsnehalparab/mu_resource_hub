// scripts/createAdmin.js
// scripts/createAdmin.js
require("dotenv").config(); // <-- add this
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function createAdmin() {
  const hashedPassword = await bcrypt.hash("snehal", 10);
  const admin = new Admin({
    //name: "Admin",
    email: "admin@example.com",
    password: "snehal",
  });

  await admin.save();
  console.log("✅ Admin created successfully");
  mongoose.disconnect();
}

createAdmin();

//const mongoose = require("mongoose");
//const bcrypt = require("bcryptjs");
//const Admin = require("../models/Admin");

//mongoose.connect("mongodb+srv://muadmin:GhOpcvsd@cluster0.pitfkuc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");

//async function createAdmin() {
  //const hashedPassword = await bcrypt.hash("admin123", 10);
  //const admin = new Admin({
    //name: "Admin",
    //email: "admin@example.com",
    //password: hashedPassword,
  //});

  //await admin.save();
  //console.log("Admin created");
  //mongoose.disconnect();
//}

//createAdmin();

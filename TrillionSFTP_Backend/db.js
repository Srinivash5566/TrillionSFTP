const monggose = require("mongoose");
require("dotenv").config();
const dbconnerct = async () => {
  try {
    await monggose.connect(process.env.MONGO_DB);
    console.log("DataBase connected successfully");
  } catch (err) {
    console.log("DataBase connection failed", err);
  }
};
module.exports = dbconnerct;

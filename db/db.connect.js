const mongoose = require("mongoose");
require("dotenv").config();

const mongoURI = process.env.MONGODB;

const initDataBase = async () => {

    await mongoose.connect(mongoURI).then(() => {
        console.log("connected to DB");
    }).catch((error) => {
        console.log("Error in connecting database", error);
    })
}

module.exports = initDataBase;
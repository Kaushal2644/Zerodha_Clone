require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/zerodhaClone";



app.listen(PORT, ()=> {
    console.log("App started");
    mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
})
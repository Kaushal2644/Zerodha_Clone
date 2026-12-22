const {Schema} = require("mongoose");

const HoldingSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
});

module.exports = {HoldingSchema};
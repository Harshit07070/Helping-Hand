const mongoose = require('mongoose');
require('dotenv').config();

async function ConnectDB() {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
        console.log("Connection Host: ", connection.connection.host);

    } catch (err) {
        console.log("Error: ", err.message);
        process.exit(1);
    }
}

module.exports = ConnectDB;
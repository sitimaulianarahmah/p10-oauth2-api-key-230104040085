const mongoose = require('mongoose');

const apiKeySchema = new mongoose.Schema({
    key: String,
    status: Boolean
});

module.exports = mongoose.model("ApiKey", apiKeySchema);

const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
    task : String,
    done: {
        type: Boolean,
        default:false
    }
});

module.exports = mongoose.model("Task-table", TaskSchema);

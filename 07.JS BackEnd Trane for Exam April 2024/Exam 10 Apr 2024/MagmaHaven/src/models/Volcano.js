const mongoose = require("mongoose");

let volcanoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minLength: 2,
  },
  location: {
    type: String,
    required: true,
    minLength: 3,
  },
  elevation: {
    type: Number,
    required: true,
    minValue: 0,
  },
  lastEruption: {
    type: Number,
    required: true,
    minValue: 0,
    maxValue: 2024,
  },
  image: {
    type: String,
    required: true,
    validate: /^https?:\/\//i,
  },
  typeVolcano: {
    type: String,
    required: true,
    enum: [
      'Supervolcanoes',
      'Submarine',
      'Subglacial',
      'Mud',
      'Stratovolcanoes',
      'Shield'
    ],
  },
  description: {
    type: String,
    required: true,
    minLength: 10,
  },

  voteList: [
    {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
  ],
  owner: {
    type: mongoose.Types.ObjectId,
    ref: "User",
  },
});

volcanoSchema.method("getVote", function () {
  return this.voteList.map((x) => x._id);
});


let Volcano = mongoose.model("Volcano", volcanoSchema);

module.exports = Volcano;

const Volcano = require('../models/Volcano');


//create
exports.create = (volcanoData) => Volcano.create(volcanoData);

//get all
exports.getAll = () => Volcano.find().lean();

//get one
exports.getOne = (volcanoId) => Volcano.findById(volcanoId).populate('voteList');

//update 
exports.update = (volcanoId, volcanoData) => Volcano.findByIdAndUpdate(volcanoId, volcanoData);

//delete
exports.delete = (volcanoId) => Volcano.findByIdAndDelete(volcanoId);

//search
exports.search = (volcanoName, volcanoType) => {
    if (volcanoName) {
        return (Volcano.find({ name: { $regex: volcanoName, $options: 'i' } }).lean());
    }

    if (!volcanoName && volcanoType) {
        return (Volcano.find({ platform: volcanoType }).lean());
    }

}


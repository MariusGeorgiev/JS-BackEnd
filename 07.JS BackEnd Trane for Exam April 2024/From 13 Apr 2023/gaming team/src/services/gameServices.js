const Games = require('../models/Games');
// const User = require('../models/User');

//create
exports.create = (gameData) => Games.create(gameData);

//get all
exports.getAll = () => Games.find().lean();

//get one
exports.getOne = (gameId) => Games.findById(gameId).populate('buyer');

//not asked
// exports.getMyWishBook = (userId) => Games.find({ buyingList: userId }).lean();

//update 
exports.update = (gameId, gameData) => Games.findByIdAndUpdate(gameId, gameData);

//delete
exports.delete = (gameId) => Games.findByIdAndDelete(gameId);

//search
exports.search = (gameText, gamePlat) => {
    if (gameText) {
        return (Games.find({ name: { $regex: gameText, $options: 'i' } }).lean());
    }

    if (!gameText && gamePlat) {
        return (Games.find({ platform: gamePlat }).lean());
    }

}
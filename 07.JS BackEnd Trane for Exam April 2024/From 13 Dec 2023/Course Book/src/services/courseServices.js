const Course = require('../models/Course');
const User = require('../models/User');

//create
exports.create = (courseData) => Course.create(courseData);

//get all
exports.getAll = () => Course.find().lean();

//get one
exports.getOne = (courseId) => Course.findById(courseId).populate('signUpList');

exports.getTopThree = () => Course.find().sort({createdAt: -1}).limit(3);
exports.findUser = (userId) => User.findById(userId);
exports.findOwner = (userId) => User.findById(userId);
exports.getMySignUp = (userId) => Course.find({ signUpList: userId}).lean();
exports.getMyCreatedCourse = (userId) => Course.find({ owner: userId}).lean();

//not asked
// exports.getMyWishBook = (userId) => Games.find({ buyingList: userId }).lean();

//update 
exports.update = (courseId, courseData) => Course.findByIdAndUpdate(courseId, courseData);

//delete
exports.delete = (courseId) => Course.findByIdAndDelete(courseId);

//search
// exports.search = (gameText, gamePlat) => {
//     if (gameText) {
//         return (Games.find({ name: { $regex: gameText, $options: 'i' } }).lean());
//     }

//     if (!gameText && gamePlat) {
//         return (Games.find({ platform: gamePlat }).lean());
//     }

// }
const mongoose = require('mongoose');

let courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 5,
    },
    type: {
        type: String,
        required: true,
        minLength: 3,
    },
    certificate: {
        type: String,
        required: true,
        minLength: 2,
    },
    image: {
        type: String,
        required: true,
        validate: /^https?:\/\//i
    },
    description: {
        type: String,
        required: true,
        minLength: 10,
    },
    price: {
        type: Number,
        required: true,
        minValue: 0,
    },
    
    signUpList: [
        {
            type: mongoose.Types.ObjectId,
            ref: 'User',
        }
    ],
    owner: {
        type: mongoose.Types.ObjectId,
        ref: 'User'
    }
});

courseSchema.method('getSignUp', function () {
    return this.signUpList.map(x => x._id);
});

courseSchema.method('getUsername', function () {
    return this.signUpList.map(x => x.username);
});

let Course = mongoose.model('Course', courseSchema);

module.exports = Course;
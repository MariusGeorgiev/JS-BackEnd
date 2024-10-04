const router = require('express').Router();
const courseServices = require('../services/courseServices');
const { isAuth } = require('../middleware/authMiddleware');


router.get('/', async (req, res) => {
    let getTop = await courseServices.getTopThree().lean();
    res.render('home', {getTop});
});

module.exports = router;
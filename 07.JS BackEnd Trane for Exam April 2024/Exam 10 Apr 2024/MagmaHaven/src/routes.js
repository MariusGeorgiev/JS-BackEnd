const router = require('express').Router();

const homeController = require('./controller/homeController');
const authController = require('./controller/authController');
const volcanoController = require('./controller/volcanoController');

router.use(homeController);
router.use('/auth', authController);
router.use('/volcano', volcanoController);
router.use('/*', (req, res) => {
    res.render('404');
});

module.exports = router;
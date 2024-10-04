const router = require('express').Router();
const courseServices = require('../services/courseServices');

//catalog
router.get('/catalog', async (req, res) => {
    let course = await courseServices.getAll();
    res.render('course/catalog', { course });
});

//create
router.get('/create', (req, res) => {
    res.render('course/create');
});

//create an offer
router.post('/create', async (req, res) => {
    try {
        await courseServices.create({ ...req.body, owner: req.user });
        res.redirect('/course/catalog');
    } catch (error) {
        console.log(error);
        res.render('course/create', { error: error.message });
    }
});

//details
router.get('/details/:courseId', async (req, res) => {
    let course = await courseServices.getOne(req.params.courseId);

    let courseData = await course.toObject();

    let isOwner = courseData.owner == req.user?._id;

    let courseOwner = await courseServices.findOwner(course.owner).lean();

    let sign = course.getSignUp();
    let signUser = course.getUsername()

    let isSign = req.user && sign.some(c => c._id == req.user?._id);

    res.render('course/details', { ...courseData, isOwner, isSign, signUser, courseOwner });
});

async function isOwner(req, res, next) {
    let course = await courseServices.getOne(req.params.courseId);

    if (course.owner == req.user._id) {
        res.redirect(`/course/details/${req.params.courseId}`);
    } else {
        next();
    }
}
//game buy , signup users
router.get('/signup/:courseId', async (req, res) => {

    let course = await courseServices.getOne(req.params.courseId);

    course.signUpList.push(req.user._id);
    await course.save();

    res.redirect(`/course/details/${req.params.courseId}`);

});



//edit
router.get('/edit/:courseId', async (req, res) => {
    const courseId = req.params.courseId
    let course = await courseServices.getOne(courseId);
    res.render('course/edit', { ...course.toObject() })
});

router.post('/edit/:courseId', async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const courseData = req.body;
        console.log(courseData);
        await courseServices.update(courseId, courseData);
        res.redirect(`/course/details/${courseId}`);
    } catch (error) {
        res.render('course/catalog', { error: error.message})
    }

});

//delete
router.get('/delete/:courseId', async (req, res) => {
    const courseId = req.params.courseId;
    await courseServices.delete(courseId);
    res.redirect('/course/catalog');
});

//search
// router.get('/search', async (req, res) => {
//     let gameText = req.query.name;
//     let gamePlat = req.query.platform;

//     let game = await gameServices.search(gameText, gamePlat);

//     if (game == undefined) {
//         game = await gameServices.getAll();
//     }

//     console.log(game);

//     res.render('search', { game })
// })



module.exports = router;
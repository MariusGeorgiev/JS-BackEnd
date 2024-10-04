const router = require('express').Router();
const volcanoServices = require('../services/volcanoServices');

//catalog
router.get('/catalog', async (req, res) => {
    let volcano = await volcanoServices.getAll();
    res.render('volcano/catalog', { volcano });
});

//create
router.get('/create', (req, res) => {
    res.render('volcano/create');
});

//create volcano wiki
router.post('/create', async (req, res) => {
    try {
        await volcanoServices.create({ ...req.body, owner: req.user });
        res.redirect('/volcano/catalog');
    } catch (error) {
        console.log(error);
        res.render('volcano/create', { error: error.message });
    }
});

//details
router.get('/details/:volcanoId', async (req, res) => {
    let volcano = await volcanoServices.getOne(req.params.volcanoId);

    let volcanoData = await volcano.toObject();

    let isOwner = volcanoData.owner == req.user?._id;

   
    let voteList = volcano.getVote();
    let isVote = req.user && voteList.some(c => c._id == req.user?._id);

    res.render('volcano/details', { ...volcanoData, isOwner, isVote});
});

//volcano vote
router.get('/vote/:volcanoId', async (req, res) => {

    let volcano = await volcanoServices.getOne(req.params.volcanoId);

    volcano.voteList.push(req.user._id);
    await volcano.save();

    res.redirect(`/volcano/details/${req.params.volcanoId}`);

});

//edit
router.get('/edit/:volcanoId', async (req, res) => {
    const volcanoId = req.params.volcanoId
    let volcano = await volcanoServices.getOne(volcanoId);
    res.render('volcano/edit', { ...volcano.toObject() })
});

router.post('/edit/:volcanoId', async (req, res) => {
    try {
        const volcanoId = req.params.volcanoId;
        const volcanoData = req.body;
        console.log(volcanoData);
        await volcanoServices.update(volcanoId, volcanoData);
        res.redirect(`/volcano/details/${volcanoId}`);
    } catch (error) {
        res.render('volcano/catalog', { error: error.message})
    }

});

//delete
router.get('/delete/:volcanoId', async (req, res) => {
    const volcanoId = req.params.volcanoId;
    await volcanoServices.delete(volcanoId);
    res.redirect('/volcano/catalog');
});

//search
router.get('/search', async (req, res) => {
    let volcanoName = req.query.name;
    let volcanoType = req.query.typeVolcano;

    let volcano = await volcanoServices.search(volcanoName, volcanoType);

    if (volcano == undefined) {
        volcano = await volcanoServices.getAll();
    }

    console.log(volcano);

    res.render('search', { volcano })

})

module.exports = router;
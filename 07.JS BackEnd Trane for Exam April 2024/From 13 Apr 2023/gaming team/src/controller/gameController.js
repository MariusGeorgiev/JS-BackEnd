const router = require('express').Router();
const gameServices = require('../services/gameServices');

//catalog
router.get('/catalog', async (req, res) => {
    let games = await gameServices.getAll();
    res.render('games/catalog', { games });
});

//create
router.get('/create', (req, res) => {
    res.render('games/create');
});

//create an offer
router.post('/create', async (req, res) => {
    try {
        await gameServices.create({ ...req.body, owner: req.user });
        res.redirect('/games/catalog');
    } catch (error) {
        console.log(error);
        res.render('games/create', { error: error.message });
    }
});

//details
router.get('/details/:gameId', async (req, res) => {
    let game = await gameServices.getOne(req.params.gameId);

    let gameData = await game.toObject();

    let isOwner = gameData.owner == req.user?._id;
    let buyer = game.getBuying();

    let isBought = req.user && buyer.some(c => c._id == req.user?._id);

    res.render('games/details', { ...gameData, isOwner, isBought });
});

async function isOwner(req, res, next) {
    let games = await gameServices.getOne(req.params.gameId);

    if (games.owner == req.user._id) {
        res.redirect(`/games/details/${req.params.gameId}`);
    } else {
        next();
    }
}
//game buy
router.get('/buy/:gameId', isOwner, async (req, res) => {

    let games = await gameServices.getOne(req.params.gameId);

    games.buyer.push(req.user._id);
    await games.save();

    res.redirect(`/games/details/${req.params.gameId}`);

});



//edit
router.get('/:gameId/edit', async (req, res) => {
    const gameId = req.params.gameId
    let game = await gameServices.getOne(gameId);
    res.render('games/edit', { ...game.toObject() })
});

router.post('/:gameId/edit', async (req, res) => {
    try {
        const gameId = req.params.gameId;
        const gameData = req.body;
        console.log(gameData);
        await gameServices.update(gameId, gameData);
        res.redirect(`/games/${gameId}/details`);
    } catch (error) {
        res.render('games/catalog', { error: error.message})
    }

});

//delete
router.get('/:gameId/delete', async (req, res) => {
    const gameId = req.params.gameId;
    await gameServices.delete(gameId);
    res.redirect('/games/catalog');
});

//search
router.get('/search', async (req, res) => {
    let gameText = req.query.name;
    let gamePlat = req.query.platform;

    let game = await gameServices.search(gameText, gamePlat);

    if (game == undefined) {
        game = await gameServices.getAll();
    }

    console.log(game);

    res.render('search', { game })
})

module.exports = router;
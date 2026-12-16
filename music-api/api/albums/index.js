import express from 'express';
import Album from './albumModel';
import asyncHandler from 'express-async-handler';

const router = express.Router();

//get a users albums w optional filters
router.get('/', async (req, res) => {
    const filter = { userId: `${req.user._id}` };
    if (req.query.genre) filter.genre = req.query.genre;
    if (req.query.type) filter.type = req.query.type;
    const albums = await Album.find(filter);
    res.status(200).json(albums);
});

//get a single album
router.get('/:id', async (req, res) => {
    const album = await Album.findById(req.params.id);
    if (album) {
        res.status(200).json(album);
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Album' });
    }
});

//create an album
router.post('/', asyncHandler(async (req, res) => {
    const newAlbum = req.body;
    newAlbum.userId = req.user._id;
    const album = await Album(newAlbum).save();
    res.status(201).json(album);
}));

//update album
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Album.updateOne({
        _id: req.params.id,
    }, req.body, { runValidators: true });
    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Album Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Album' });
    }
});

//delete album
router.delete('/:id', async (req, res) => {
    const result = await Album.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Album' });
    }
});

export default router;

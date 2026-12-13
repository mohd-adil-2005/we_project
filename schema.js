const Joi = require('joi');

const categoryValues = [
    'Trending',
    'Rooms',
    'Iconic cities',
    'Castles',
    'Amazing pool',
    'Farms',
    'Arctic',
    'Camping',
    'Mountains',
    'Domes',
    'Boat',
];

module.exports.listingschema = Joi.object({
    listing: Joi.object({
        title: Joi.string().min(3).max(60).required(),
        description: Joi.string().min(3).max(200).required(),
        image: Joi.string().allow('', null),
        price: Joi.number().required().min(0),
        location: Joi.string().trim().min(2).required(),
        country: Joi.string().trim().min(2).required(),
        Category: Joi.string().valid(...categoryValues).required(),
    }).required(),
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().min(1).required().max(5),
        comment: Joi.string().trim().min(2).required(),
    }).required(),
});



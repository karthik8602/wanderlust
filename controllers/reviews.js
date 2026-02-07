const { models } = require("mongoose");
const listing = require("../models/listing");
const Review = require("../models/review.js");

module.exports.createReview = async (req, res) => {
  const lst = await listing.findById(req.params.id);
  const newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  lst.reviews.push(newReview);
  await newReview.save();
  await lst.save();
  req.flash("success", "New Review Added");

  res.redirect(`/listing/${lst._id}`);
};

module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;

  await listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted");
  res.redirect(`/listing/${id}`);
};

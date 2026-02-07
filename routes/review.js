const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError");
const Review = require("../models/review.js");
const listing = require("../models/listing.js");
const {
  validateReview,
  isLoggedin,
  isReviewAuther,
} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

//post Review route
router.post(
  "/",
  isLoggedin,
  validateReview,
  wrapAsync(reviewController.createReview),
);

//delete Review route
router.delete(
  "/:reviewId",
  isLoggedin,
  isReviewAuther,
  wrapAsync(reviewController.destroyReview),
);

module.exports = router;

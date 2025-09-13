const express = require("express");
const paymentController = require("../controllers/paymentController");
const auth = require("../services/auth");

const router = express.Router();

router.post(
  "/create-checkout-session",
  auth,
  paymentController.createCheckoutSession
);

module.exports = router;

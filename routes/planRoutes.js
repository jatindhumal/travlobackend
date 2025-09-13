const express = require("express");
const multer = require("multer");
const planController = require("../controllers/planController");

const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", planController.getPlans);
router.post("/", upload.single("image"), planController.createPlan);

module.exports = router;

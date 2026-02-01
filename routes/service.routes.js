const express = require("express");
const router = express.Router();
const controller = require("../controllers/service.controller");

router.get("/", controller.getServices);
router.post("/", controller.createService);

module.exports = router;

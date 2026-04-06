let express = require('express');
let { getSummary, getCategoryBreakdown, getMonthlyTrends, getRecentActivity } = require('../controllers/dashboard.controller');
let auth = require('../../utils/authentication');
let authorize = require('../../utils/authorization');

let router = express.Router();

router.get("/summary", auth, authorize("admin", "analyst"), getSummary);
router.get("/categories", auth, authorize("admin", "analyst"), getCategoryBreakdown);
router.get("/trends", auth, authorize("admin", "analyst"), getMonthlyTrends);
router.get("/recent", auth, authorize("admin", "analyst", "viewer"), getRecentActivity);

module.exports = router;

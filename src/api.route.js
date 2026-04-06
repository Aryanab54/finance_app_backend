let express = require('express');
let userRouter = require('./routes/user.route');
let recordRouter = require('./routes/record.route');
let dashboardRouter = require('./routes/dashboard.route');

let router = express.Router();

router.use("/users", userRouter);
router.use("/records", recordRouter);
router.use("/dashboard", dashboardRouter);

module.exports = router;

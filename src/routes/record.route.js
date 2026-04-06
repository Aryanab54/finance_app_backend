let express = require('express');
let { body } = require('express-validator');
let { createRecord, getRecords, updateRecord, deleteRecord } = require('../controllers/record.controller');
let auth = require('../../utils/authentication');
let authorize = require('../../utils/authorization');
let validate = require('../../utils/validation');

let router = express.Router();

router.post("/",
    auth,
    authorize("admin", "analyst"),
    [
        body("amount").isNumeric().withMessage("Amount must be a number"),
        body("type").isIn(["income", "expense"]).withMessage("Type must be income or expense"),
        body("category").notEmpty().withMessage("Category is required"),
        body("date").isISO8601().withMessage("Valid date is required")
    ],
    validate,
    createRecord
);

router.get("/", auth, authorize("admin", "analyst", "viewer"), getRecords);

router.patch("/:id",
    auth,
    authorize("admin", "analyst"),
    [
        body("amount").optional().isNumeric().withMessage("Amount must be a number"),
        body("type").optional().isIn(["income", "expense"]).withMessage("Type must be income or expense"),
        body("date").optional().isISO8601().withMessage("Valid date is required")
    ],
    validate,
    updateRecord
);

router.delete("/:id", auth, authorize("admin"), deleteRecord);

module.exports = router;

let express = require('express');
let { body } = require('express-validator');
let { register, login, getUsers, updateUser } = require('../controllers/user.controller');
let auth = require('../../utils/authentication');
let authorize = require('../../utils/authorization');
let validate = require('../../utils/validation');

let router = express.Router();

router.post("/register",
    [
        body("name").notEmpty().withMessage("Name is required"),
        body("email").isEmail().withMessage("Valid email is required"),
        body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
        body("role").optional().isIn(["viewer", "analyst", "admin"]).withMessage("Invalid role")
    ],
    validate,
    register
);

router.post("/login",
    [
        body("email").isEmail().withMessage("Valid email is required"),
        body("password").notEmpty().withMessage("Password is required")
    ],
    validate,
    login
);

router.get("/", auth, authorize("admin"), getUsers);

router.patch("/:id", auth, authorize("admin"),
    [
        body("role").optional().isIn(["viewer", "analyst", "admin"]).withMessage("Invalid role"),
        body("status").optional().isIn(["active", "inactive"]).withMessage("Invalid status")
    ],
    validate,
    updateUser
);

module.exports = router;

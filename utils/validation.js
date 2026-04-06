let { validationResult } = require('express-validator');

let validate = (req, res, next) => {
  let errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array().map((e) => ({ field: e.path, message: e.msg })) });
  next();
};

module.exports = validate;

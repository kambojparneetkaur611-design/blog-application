const{body} = require('express-validator');
const { registerValidation } = require("../middleware/validator");

const registerValidator = [
    body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min:3, max:15})
    .withMessage('Name should be 3 to 15 char long')
    ,
      body('email')
    .notEmpty()
    .withMessage('email is required')
    .isEmail()
    .withMessage('please include a valid email')
    ,

body("password")
.notEmpty()
.withMessage("password is required")
.isLength({min: 6})
.withMessage('pasword should be at least 6 character')
.isStrongPassword()
.withMessage('Pasword must contain at least one uppercase letter, one lowecase letter, one number')

]
// module.exports = registerValidation

module.exports = { registerValidator };
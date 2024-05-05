const User = require("../models/User");

// handle errors
const handleErrors = (err) => {
  console.log(err.message, err.code);

  const errorMsg={email: "", password: ""};
    if (error.code==11000){
        errorMsg["email"]="Email already exists";
    }
    else{
        if (error.errors.email){
            errorMsg["email"]=error.errors.email.properties.message;
        }
        if (error.errors.password){
            errorMsg["password"]=error.errors.password.properties.message;
        }
    }
  return errorMsg;
}

// controller actions
module.exports.signup_get = (req, res) => {
  res.render('signup');
}

module.exports.login_get = (req, res) => {
  res.render('login');
}

module.exports.signup_post = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.create({ email, password });
    res.status(201).json(user);
  }
  catch(err) {
    const errors = handleErrors(err);
    res.status(400).json({ errors });
  }
 
}

module.exports.login_post = async (req, res) => {
  const { email, password } = req.body;

  console.log(email, password);
  res.send('user login');
}

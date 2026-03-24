const catchAsync = require("../../utils/catchAsync/catchAsync");
const User = require("../../model/userModel");

const author = catchAsync(async (req, res, next) => {
  const { name, email, password } = req.body;
  console.log(name);
  console.log(email);
  console.log(password);

  const existingUser = await User.findOne({ email });
  if (!existingUser) {
    const newUser = new User({
      name,
      email,
      password,
    });
    await newUser.save();
    return res.status(201).json({
      message: "New user Synced",
      newUser,
    });
  }
  res.status(200).json({
    message: "Already user exists",
    existingUser,
  });
});

module.exports = author;

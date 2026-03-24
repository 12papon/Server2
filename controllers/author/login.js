const jwt = require("jsonwebtoken");
const User = require("../../model/userModel");
const catchAsync = require("../../utils/catchAsync/catchAsync");

const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) {
    res.status(404).json({
      message: "User not Found",
    });
  }
  //access Token create
  const accessToken = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "10m" },
  );

  //refresh token create
  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" },
  );

  //response area
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "Strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // ৭ দিন (মিলিসেকেন্ডে)
  });

  //access Token send response body
  res.status(200).json({
    success: true,
    message: "Login Success!",
    accessToken,
    user: { id: user._id, email: user.email },
  });
});

module.exports = login;

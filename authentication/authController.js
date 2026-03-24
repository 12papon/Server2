const jwt = require("jsonwebtoken");

const refreshTokenHandler = (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.refreshToken)
    return res.status(401).json({ message: "No refresh token found" });
  const refreshToken = cookies.refreshToken;
  console.log(refreshToken);

  //verify
  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decode) => {
    if (err) return res.status(403).json({ message: "Invalid Refresh Token" });
    console.log(decode);
    const accessToken = jwt.sign(
      { userId: decode.userId },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" },
    );

    //new refresh token create
    const RefreshTokenNew = jwt.sign(
      { userId: decode.userId },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "7d" },
    );
    res.cookie("refreshToken", RefreshTokenNew, {
      httpOnly: true,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json({ accessToken });
  });
};

module.exports = refreshTokenHandler;

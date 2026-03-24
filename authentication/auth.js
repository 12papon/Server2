const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeder = req.headers["authorization"];
  const token = authHeder && authHeder.split(" ")[1];
  if (!token) {
    res.status(401).json({
      success: false,
      message: "আপনি এই তথ্য দেখার অনুমতিপ্রাপ্ত নন (No Token Provided)",
    });
  }

  //token decoding
  const decode = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  req.user = decode;
  next();
};
module.exports = verifyToken;

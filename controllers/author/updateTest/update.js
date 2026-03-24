const Test = require("../../../model/testSchema");
const jwt = require("jsonwebtoken");

const addTest = async (req, res) => {
  const { name, price, category, stock, rating } = req.body;

  const existingTest = await Test.findOne({ name });
  if (existingTest) {
    return res.status(200).json({
      message: "Product already exist",
      existingTest,
    });
  }
  const newTest = new Test({
    name,
    price,
    category,
    stock,
    rating,
  });
  const ok = await newTest.save();
  res.status(201).json({
    message: "Data create successfully",
    ok,
  });
};
const getTest = async (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decode) => {
    if (err) return res.json({ message: "Token invalidate" });
    res.send(decode);
  });

  //const queryStr = req.query;

  // const products = await Test.find({
  //   $and: [
  //     {$lt}
  //   ]
  // });
  // res.status(200).json({
  //   message: "Data found",
  //   products,
  // });
};

module.exports = {
  addTest,
  getTest,
};

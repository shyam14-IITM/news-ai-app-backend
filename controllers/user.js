import axios from "../config/axios.js";
import User from "../models/user.js";
import Article from "../models/article.js";
import jwt from "jsonwebtoken";

export const getSavedArticles = async (req, res) => {
  try {
    const decoded = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).populate("savedArticles");
    const savedArts = user.savedArticles;
    console.log({ decoded });
    console.log({ savedArts });
    console.log('sending response json ')
    res.status(200).json({savedArticles : savedArts});
  } catch (err) {
    console.log(err);
  }
};

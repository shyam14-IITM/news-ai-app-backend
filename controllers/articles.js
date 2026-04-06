import axios from "../config/axios.js";
import User from "../models/user.js";
import Article from "../models/article.js";
import jwt from 'jsonwebtoken';
const getArticles = async (req, res) => {
    console.log("getArticles called");
  try {
    const NEWS_API_KEY = process.env.NEWS_API_KEY;
    const { keywords = [], country = "in", pageNo = 1 } = req.body;
    const { type } = req.params;

    let url = "";

    if (type === "everything") {
      const searchQuery = keywords.length
        ? keywords.join(" OR ")
        : "";

      url = `/everything?q=${encodeURIComponent(searchQuery)}&page=${pageNo}&pageSize=10&apiKey=${NEWS_API_KEY}`;
    } 
    
    else if (type === "top-headlines") {
      url = `/top-headlines?country=${country}&page=${pageNo}&pageSize=10&apiKey=${NEWS_API_KEY}`;
    }

    if (!url) {
      return res.status(400).json({ error: "Invalid type" });
    }

    const response = await axios.get(url);

    return res.json(response.data);
  } catch (err) {
    console.error(err.message);
    return res.status(500).json({ error: "Failed to fetch news" });
  }
};
export const saveArticle = async (req, res) => {
  const {article} = req.body;
  const {token} = req.cookies;
  try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const savedArticle = await Article.create(article);
  console.log(savedArticle);
  const user = await User.findById(decoded.id);
  console.log("before update", user);
  user.savedArticles.push(savedArticle._id);
  console.log("after update", user);
  await user.save();
  res.status(200).send('article saved successfully');

  } catch (error) {
    console.log(error);
    res.send('Failed to save Article');
  }



  // const 
}
export const deleteArticle = async (req, res) => {
  console.log("INSIDE DELETE ARTICLE");
  const {articleUrl} = req.body;
  console.log({articleUrl});
  const {token} = req.cookies;
  try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
 
  const user = await User.findById(decoded.id).populate('savedArticles');
  console.log("before update", user);
  const articleId = user.savedArticles.find(a => a.url == articleUrl)._id;
  console.log({articleId});
  user.savedArticles = [...user.savedArticles.filter(a => a.url != articleUrl)];
  console.log("after update", user);
  await user.save();

  const deletedArt = await Article.findByIdAndDelete(articleId);
  console.log({deletedArt});
  res.status(200).send('article removed successfully from saved list');

  } catch (error) {
    console.log(error);
    res.send('Failed to remove Article');
  }



  // const 
}
export default getArticles;
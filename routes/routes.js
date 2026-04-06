import { Router } from "express";
import getArticles, { genSummary } from "../controllers/articles.js";
import { checkAuth, login, logout, register } from "../controllers/auth.js"; 
import { saveArticle, deleteArticle } from "../controllers/articles.js";
import { getSavedArticles } from "../controllers/user.js";

const router = Router();
router.get('/user/articles', getSavedArticles );
router.post('/summary', genSummary);
router.get('/me', checkAuth );
router.post("/articles/:type", getArticles );
router.post("/auth/register", register );
router.post("/auth/login", login );
router.post("/auth/logout", logout );
router.post("/article/save", saveArticle);
router.post("/article/delete", deleteArticle);

export default router;
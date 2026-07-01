const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { getAllPost, getMyPost, updatePost, deletePost, CreatePost } = require("../controllers/postController");
const{} = require
const router = express.Router();

router.get("/",getAllPost);

router.get("/ my-post",authMiddleware,getMyPost);

router.post("/", authMiddleware,CreatePost);

router.put("/update/:id", authMiddleware, updatePost);
router.delete("/delete/:id", authMiddleware, deletePost);

module.exports = router;
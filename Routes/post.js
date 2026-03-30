const express = require("express");
const router = express.Router();
const Post = require("../Model/Post");
const User = require("../Model/User");

const multer = require("multer");
const path = require("path");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 200 * 1024 * 1024 } 
});
router.get("/", async (req, res) => {

  try {

    const posts = await Post.find().sort({ createdAt: -1 });

    res.json(posts);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Failed to fetch posts"
    });

  }

});
router.post("/", upload.single("media"), async (req, res) => {

  try {

    const {
      userEmail,
      userName,
      userPhoto,
      caption,
      mediaType,
      friendCount
    } = req.body;

    const user = await User.findOne({ email: userEmail });

    // Skip friend count check for testing
    const count = 5; // Assume user has friends for testing
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const postsToday = await Post.countDocuments({
      userEmail: userEmail,
      createdAt: { $gte: today }
    });

    // Skip friend requirement for testing
    // if (count === 0) {
    //   return res.status(403).json({
    //     error: "You need at least 1 friend to post"
    //   });
    // }

    if (count === 1 && postsToday >= 1) {
      return res.status(403).json({
        error: "You can only post once per day"
      });
    }

    if (count === 2 && postsToday >= 2) {
      return res.status(403).json({
        error: "You can only post twice per day"
      });
    }

    if (count > 10) {
      // unlimited posts allowed
    }
    const mediaUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const newPost = new Post({
      userId: user?._id || "",
      userEmail,
      userName,
      userPhoto,
      caption,
      mediaUrl,
      mediaType,
      likes: [],
      comments: [],
      shares: 0,
      sharedWith: []
    });

    const savedPost = await newPost.save();

    res.status(201).json(savedPost);

  } catch (error) {

    console.log(error);
    res.status(500).json({ error: "Failed to create post" });

  }
});
router.put("/:id/like", async (req, res) => {

  try {

    const { userEmail } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post.likes.includes(userEmail)) {
      post.likes.push(userEmail);
    }

    await post.save();

    res.json(post);

  } catch (error) {
    res.status(500).json({ error: "Like failed" });
  }

});
router.put("/:id/comment", async (req, res) => {
  try {
    const { userId, userName, text } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    post.comments.push({
      userId,
      userName,
      text,
    });

    await post.save();

    res.json(post);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to add comment" });
  }
});
router.put("/:id/share", async (req, res) => {
  try {
    const { friendEmail } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    // Increment share count
    post.shares += 1;

    // Add friend to sharedWith array if not already there
    if (friendEmail && !post.sharedWith.includes(friendEmail)) {
      post.sharedWith.push(friendEmail);
    }

    await post.save();

    res.json(post);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to share post" });
  }
});
router.post("/share", async (req, res) => {

  try {

    const { postId, friendEmail } = req.body;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        error: "Post not found"
      });
    }

    post.shares += 1;

    await post.save();

    res.json(post);

  } catch (error) {

    console.log(error);
    res.status(500).json({
      error: "Share failed"
    });

  }

});
router.delete("/:id", async (req, res) => {
  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({ message: "Post deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: "Failed to delete post" });
  }
});

router.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      error: "Video file too large. Maximum allowed is 200MB."
    });
  }

  next(err);
});
module.exports = router;
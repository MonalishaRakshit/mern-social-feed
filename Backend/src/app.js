const express = require("express");
const multer = require("multer");
const uploadFile = require("../services/storage.service");
const postModel = require("./models/post.model");
const cors = require("cors"); /* npm i cors */

const app = express();
app.use(cors()); /* we use it as a middleware */
app.use(express.json());

/* we use multer here because this is file format not text format .... and express can read the file with the help of multer*/
const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  // console.log(req.body);
  // console.log(req.file);

  const result = await uploadFile(req.file.buffer);

  const post = await postModel.create({
    image: result.url,
    caption: req.body.caption,
  });

  return res.status(201).json({
    message: "Post created successfully",
    post,
  });
});

app.get("/posts", async (req, res) => {
  const posts = await postModel.find();

  return res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
});

module.exports = app;

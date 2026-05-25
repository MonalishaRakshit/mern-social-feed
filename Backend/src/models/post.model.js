const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  image: String,
  caption: String,
});

const postModel = mongoose.model("post", postSchema);
/* in post we give a name of the collection ....collection is where we store the data */

module.exports = postModel;

/* 

post = {   post is a collection
image:string,
caption:string
}

user = {      user is also a collection
name:string,
email:string,
password:string,
posts: [post1, post2, post3]
}

*/

import React, {
  useState,
  useEffect,
} from "react"; /* we use useEffect here so the API can call only once */
import axios from "axios";

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image:
        "https://assets.gqindia.com/photos/65b22e9b09178d76cef2c6b5/16:9/w_2560%2Cc_limit/Ultra-expensive-things-worth-Crores-owned-by-Deepika-Padukone.jpg",
      caption: "Beautiful and Successful Actress",
    },
  ]);

  useEffect(() => {
    axios.get("http://localhost:3000/posts").then((res) => {
      //console.log(res.data);
      setPosts(res.data.posts);
    });
  });

  return (
    <section className="feed-section">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No posts available</h1>
      )}
    </section>
  );
};

export default Feed;

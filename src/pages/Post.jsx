import { useEffect, useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";

/*
  - Route page: "/posts/:id"
  - Uses route params to fetch and display a single Dev.to article
  - Displays tag list
*/

export default function Post() {
  const { id } = useParams();
  
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  
  useEffect(() => {
    let isMounted = true;

    async function fetchPost() {
      try {
        setStatus("loading");
        setErrorMessage("");

        const response = await fetch(`https://dev.to/api/articles/${id}`);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (isMounted) {
          setPost(data);
          setStatus("ready");
        }
      } catch (error) {
        if (isMounted) {
          setStatus("error");
          setErrorMessage(error.message || "Unable to load this post.");
        }
      }
    }

    fetchPost();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const tagText = useMemo(() => {
    const tags = String(post?.tag_list || "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

      return tags.length ? tags.join(", ") : "No tags listed.";
  }, [post]);

  return (
    <section className="stack">
      <div className="card">
        <Link className="actionLink" to="/posts">
          ← Back to Posts
        </Link>
      </div>

      {status === "loading" && (
        <div className="card">
          <p className="postContent">Loading post...</p>
        </div>
      )}

      {status === "error" && (
        <div className="card">
          <h1>Post Not Found</h1>
          <p className="postContent">{errorMessage}</p>
        </div>
      )}

      {status === "ready" && post && (
        <div className="card">
          <h1>{post.title}</h1>

          <p className="authorRow">
            By {post.user?.name || "Unknown"} • ❤️ {post.public_reactions_count ?? 0}
          </p>

          <p className="postContent">{post.descripton || "No description available."}</p>

          <p className="postContent"><strong>Tags:</strong> {tagText}</p>

          <a className="actionLink" href={post.url} target="blank" rel="noreferrer">
            Read on Dev.to
          </a>
        </div>
      )}      
    </section>
  );
}
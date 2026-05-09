import { Link } from "react-router-dom";

/*
  - Route page: "/"
  - Landing page for the blog
  - Highlights key features and links users to the Posts page
*/

export default function Home() {
  return (
    <section className="stack">
      <div className="card">
        <h1>Home</h1>
        <p>
          Welcome to the blog. This project demonstrates React Router navigation,
          route parameters, and a multi-page layout, with real articles from the Dev.to API.
        </p>

        <Link className="actionLink" to="/posts">
          Browse Posts →
        </Link>
      </div>

      <div className="card">
        <h2>What this app demonstrates</h2>
        <ul className="postContent">
          <li>Client-side routing with React Router</li>
          <li>Dynamic route parameters for post details (/posts/:id)</li>
          <li>Fetching real data from an external API (Dev.to)</li>
          <li>Search, tag filters, and pagination</li>
          <li>Simple route transitions for a smoother UI</li>
        </ul>
      </div>

      <div className="card">
        <h2>How to use it</h2>
        <p className="postContent">
          Open the Posts page to search by title/author/description, filter by tag,
          and click any post to view its details.
        </p>
      </div>
    </section>
  );
}
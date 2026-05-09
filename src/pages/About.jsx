/*
  - Route page: "/about"
  - Project overview / write-up
  - Summarizes routing structure and features
*/

export default function About() {
  return (
    <section className="stack">
      <div className="card">
        <h1>About</h1>
        <p>
          This is a multi-page blog application built with React and React Router.
          It pulls real articles from the Dev.to public API and demonstrates dynamic routing,
          filtering, and pagination.
        </p>
      </div>

      <div className="card">
        <h2>Route map</h2>
        <ul className="postContent">
          <li><strong>/</strong> Home</li>
          <li><strong>/posts</strong> Posts list (search, tags, pagination)</li>
          <li><strong>/posts/:id</strong> Post details (route params)</li>
          <li><strong>/about</strong> About this project</li>
        </ul>
      </div>

      <div className="card">
        <h2>Data source</h2>
        <p className="postContent">
          Posts are fetched from the Dev.to public API. Each post links to a details page
          using its article id.
        </p>
      </div>
    </section>
  );
}
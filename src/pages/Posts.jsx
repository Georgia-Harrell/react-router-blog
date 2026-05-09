import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import SearchAndFiltersPanel from "../components/SearchAndFiltersPanel";
import { fetchDevToPosts } from "../utils/devtoApi";

/*
  - Route page: "/posts"
  - Fetches and displays real blog articles from the Dev.to public API
  - Each post links to its details page using route params
  - Search by title/description/author 
  - Tag chip filter (from tag_list)
  - Client-side pagination
*/

const pageSize = 6;

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");

  const [searchText, setSearchText] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [page, setPage] = useState(1);

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (searchText || activeTag !== "All") {
      setShowFilters(true);
    }
  }, [searchText, activeTag]);

  useEffect(() => {
    let isMounted = true;

    async function fetchPosts() {
      try {
        setStatus("loading");
        setErrorMessage("");

        const data = await fetchDevToPosts(30, 7);

        if (isMounted) {
          setPosts(data);
          setStatus("ready");
        }
      } catch (error) {
        if (isMounted) {
          setStatus("error");
          setErrorMessage(error.message || "Unable to load posts.");
        }
      }
    }

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: "smooth"});
  }, [page]);

  // Build tag options from the posts (Dev.to returns comma string in tag_list)
  const tagOptions = useMemo(() => {
    const tags = new Set();

    posts.forEach((post) => {
      if (!post?.tag_list) return;

      const list = String(post.tag_list)
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      list.forEach((tag) => tags.add(tag));
    });

    return ["All", ...Array.from(tags).sort((a, b) => a.localeCompare(b))];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return posts.filter((post) => {
      const title = (post.title || "").toLowerCase();
      const description = (post.description || "").toLowerCase();
      const author = (post.user?.name || "").toLowerCase();

      const matchesSearch =
        !query || title.includes(query) || description.includes(query) || author.includes(query);

      const matchesTag =
        activeTag === "All" ||
        String(post.tag_list || "")
          .split(",")
          .map((tag) => tag.trim())
          .includes(activeTag);

      return matchesSearch && matchesTag;
    });
  }, [posts, searchText, activeTag]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));

  const pagedPosts = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [filteredPosts, page]);

  // If filters change, reset to page 1 so you never land on an empty page
  useEffect(() => {
    setPage(1);
  }, [searchText, activeTag]);

  return (
    <section className="stack">
      <div className="card">
        <h1>Posts</h1>
        <p className="postContent">Real articles pulled from the Dev.to public API.</p>
      </div>

      <SearchAndFiltersPanel
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters((current) => !current)}
        searchText={searchText}
        onSearchTextChange={setSearchText}
        activeTag={activeTag}
        onActiveTagChange={setActiveTag}
        tagOptions={tagOptions}
      /> 

      <div className="metaRow">
        <span>
          Showing <strong>{filteredPosts.length}</strong> post(s)
        </span>

        <span>
          Page <strong>{page}</strong> / <strong>{totalPages}</strong>  
        </span>

        <span>
          Tag: <strong>{activeTag}</strong>
        </span>
      </div>      

      {status === "loading" && (
        <div className="card">
          <p className="postContent">Loading posts...</p>
        </div>
      )}

      {status === "error" && (
        <div className="card">
          <p className="postContent">Could not load posts.</p>
          <p className="postContent">{errorMessage}</p>
        </div>
      )}

      {status === "ready" && (
        <>
          <ul className="postList stack">
            {pagedPosts.map((post) => (
              <li key={post.id} className="card">
                <Link className="postLink" to={`/posts/${post.id}`}>
                  <h2 className="postTitle">{post.title}</h2>

                  <p className="postContent">
                    {post.description || "No description available."}
                  </p>

                  <p className="authorRow">
                    By {post.user?.name || "Unknown"} • ❤️ {post.public_reactions_count ?? 0}
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="paginationRow" aria-label="Pagination">
            <button
              type="button"
              className="pageButton"
              onClick={() => setPage((page) => Math.max(1, page - 1))}
              disabled={page === 1}
            >
              Previous
            </button>

            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              // Simple window around the current page
              const start = Math.max(1, Math.min(page - 2, totalPages - 4));
              const pageNumber = start + i;

              if (pageNumber > totalPages) return null;

              return (
                <button
                  key={pageNumber}
                  type="button"
                  className={`pageButton ${pageNumber === page ? "pageButtonActive" : ""}`}
                  onClick={() => setPage(pageNumber)}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              type="button"
              className="pageButton"
              onClick={() => setPage((page) => Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}              
    </section>
  );
}
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import Pagination from "../../components/Pagination";

function Posts() {
  const [params, setParams] = useSearchParams();
  // eslint-disable-next-line no-constant-binary-expression
  const [page, setPage] = useState(() => +params.get("page") ?? 1);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=20&_page=${page}`)
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, [page]);
  useEffect(() => {
    setParams({ page });
  }, [page, setParams]);
  return (
    <div>
      <h1>Posts List</h1>
      <ul>
        {posts.map((post, index) => {
          return (
            <li key={index}>
              <Link to={`/posts/${post.id}`}>
                {post.id}.{post.title}
              </Link>
            </li>
          );
        })}
      </ul>
      <Pagination
        currentPage={page}
        totalPages={5}
        onPageChange={setPage}
      />
    </div>
  );
}

export default Posts;

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, selectAllPosts } from "./slice/postsSlice";
import PostCart from "./components/PostCart";
import Pagination from "./components/Pagination";

const App = () => {
  const dispatch = useDispatch();
  const posts = useSelector(selectAllPosts);
  const status = useSelector((state) => state?.posts?.status ?? "idle");
  const error = useSelector((state) => state?.posts?.error ?? null);

  const postsPerPage = 6;

  const [uiLoading, setUiLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (status === "idle") dispatch(fetchPosts());

    const timer = setTimeout(() => {
      setUiLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [status, dispatch]);

  const totalPosts = posts.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / postsPerPage));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  const currentPosts = (posts || []).slice(start, end);

  return (
    <div className="min-h-screen bg-gray-100 px-4 sm:px-6 lg:px-10 py-10">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-8">
        Posts List
      </h1>

      {uiLoading && (
        <p className="text-center text-blue-600 text-lg">Loading…</p>
      )}

      {!uiLoading && status === "loading" && (
        <p className="text-center text-blue-600 text-lg">Loading…</p>
      )}

      {!uiLoading && status === "failed" && (
        <div className="text-center text-red-500">
          <p>Error: {error}</p>
          <button
            onClick={() => dispatch(fetchPosts())}
            className="mt-2 underline"
          >
            Retry
          </button>
        </div>
      )}

      {!uiLoading && status === "succeeded" && (
        <>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentPosts.map((post) => (
                <PostCart key={post.id} post={post} />
              ))}
            </div>
          </div>

          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}

      {!uiLoading && status === "succeeded" && totalPosts === 0 && (
        <p className="text-center text-gray-500 mt-6">No posts</p>
      )}
    </div>
  );
};

export default App;

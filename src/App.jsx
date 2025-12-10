import React, { useEffect, useState } from "react";
import PostCart from "./components/PostCart";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, selectAllPosts, setPage } from "./slice/postsSlice";

const App = () => {
  const page = useSelector((state) => state.posts);
  const dispatch = useDispatch();
  const posts = useSelector(selectAllPosts);
  const status = useSelector((state) => state?.posts?.status ?? "idle");
  const error = useSelector((state) => state?.posts?.error ?? null);

  const [delayDone, setDelayDone] = useState(false);

  const limit = 6;

  useEffect(() => {
    setDelayDone(false);
    setTimeout(() => {
      setDelayDone(true);
    }, 5000);
  }, []);

  useEffect(() => {
    if (status == "idle") {
      dispatch(fetchPosts());
    }
  }, [status, dispatch, page]);

  const visiblePosts = posts ? posts.slice(0, limit) : [];

  return (
    <div className="min-h-screen bg-gray-100 px-4 sm:px-6  lg:px-10 py-10">
      <h1 className="text-2xl font-semibold text-center mb-8">Posts List</h1>

      {(!delayDone || status === " loading") && (
        <p className="text-center text-blue-600 text-lg">Loading..</p>
      )}

      {status === "failed" && (
        <p className="text-center text-blue-600 text-lg">Error : {error}</p>
      )}

      {status === "success" && visiblePosts.length > 0 && (
        <div className="grid grid-cols-3 gap-6">
          {visiblePosts?.map((post) => (
            <PostCart key={post.id} post={post} />
          ))}
        </div>
      )}

      {status === "success" && visiblePosts.length === 0 && (
        <p className="text-center text-blue-600 text-lg">No Post</p>
      )}

      <div className="flex itmes-center mt-4 gap-8">
        <button
          onClick={() => (page >= 6 ? dispatch(setPage(page - 6)) : "")}
          className="px-2 py-1 bg-gray-300 cursor-pointer rounded-md"
        >
          Prev
        </button>
        <button
          onClick={() => dispatch(setPage(page + 6))}
          className="px-2 py-1 bg-gray-300 cursor-pointer rounded-md"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

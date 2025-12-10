import React from "react";
import img from "../assets/img.jpg";
import { useDispatch } from "react-redux";
import { deletePost } from "../slice/postsSlice";

const PostCart = ({ post }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deletePost(post.id));
  };
  return (
    <>
      <div className="bg-white shadow-lg rounded-md p-4 relative flex flex-col  w-full h-[320px]">
        <button
          onClick={handleDelete}
          className="absolute top-2 right-2 text-red-500 text-xl"
        >
          X
        </button>
        <h2 className="font-semibold text-lg mb-2 truncate">{post.title}</h2>
        <p className="text-gray-600 text-sm line-clamp-2 truncate">
          {post.body}
        </p>
        <p className="text-gray-400 text-xs mt-2">{new Date().toUTCString()}</p>
        <img src={img} alt="logo" className="w-full h-[160px] object-cover rounded-md" />
      </div>
    </>
  );
};

export default PostCart;

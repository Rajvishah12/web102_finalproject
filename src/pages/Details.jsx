import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import { supabase } from "../client";
import "./Details.css";

const Details = () => {
  const { id } = useParams();
  const [post, setPost] = useState({
    title: "",
    breed: "",
    description: "",
    created_at: "",
    betCount: 0,
  });

  useEffect(() => {
    const fetchPosts = async () => {
      const { data } = await supabase
        .from("FinalPosts")
        .select()
        .eq("id", id)
        .single();
      setPost({
        title: data.title,
        breed: data.breed,
        description: data.description,
        created_at: data.created_at,
        betCount: data.betCount,
      });
    };
    fetchPosts();
  }, [id]);

  const deletePost = async (event) => {
    event.preventDefault();
    await supabase.from("FinalPosts").delete().eq("id", id);

    window.location = "/";
  };

  const updateCount = async (event) => {
  event.preventDefault();
  await supabase
    .from('FinalPosts')
    .update({ betCount: post.betCount + 1})
    .eq('id', id)

  setPost((prevPost) => ({
    ...prevPost,
    betCount: prevPost.betCount + 1,}))
  }

  return (
    <div className="dogDetails">
      {/* Render dog details here */}
      <p className="detailInfo">Name: {post.title}</p>
      <p className="detailInfo">Breed: {post.breed}</p>
      <p className="detailInfo">
        {new Date(post.created_at).toLocaleString("en-US")}
      </p>
      <img className="dogImage" src={post.description} alt="Dog Image" />
      <button onClick={updateCount} >🐶 Up Vote: {post.betCount}</button>
      <Link to={"/edit/" + id}>
        <button>Edit</button>
      </Link>
      <button onClick={deletePost}>Delete</button>
    </div>
  );
};

export default Details;

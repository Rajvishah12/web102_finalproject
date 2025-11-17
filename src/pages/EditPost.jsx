import {useState, useEffect} from 'react'
import { useParams } from 'react-router'
import './EditPost.css'
import { supabase } from '../client'

const EditPost = ({data}) => {

    const {id} = useParams()
    const [post, setPost] = useState({id: null, title: "", breed: "", description: ""})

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
      });
    };
    fetchPosts();
  }, [id]);

    const handleChange = (event) => {
        const {name, value} = event.target
        setPost( (prev) => {
            return {
                ...prev,
                [name]:value,
            }
        })
    }

    const updatePost = async(event) =>{
        event.preventDefault();
        await supabase
            .from('FinalPosts')
            .update({ title: post.title, breed: post.breed,  description: post.description})
            .eq('id', id);
        
        window.location = "/";
        
    }

    const deletePost = async(event) => {
        event.preventDefault();
        await supabase
            .from('FinalPosts')
            .delete()
            .eq('id', id);

        window.location = "/";
    }

    return (
        <div>
            <form onSubmit={updatePost}>
                <label htmlFor="title">Title (Name)*</label> <br />
                <input type="text" id="title" name="title" value={post.title} onChange={handleChange} required/><br />
                <br/>

                <label htmlFor="author">Breed</label><br />
                <input type="text" id="breed" name="breed" value={post.breed} onChange={handleChange} /><br />
                <br/>

                <label htmlFor="description">ImageURL</label><br />
                <textarea rows="5" cols="50" id="description" name="description" value={post.description} onChange={handleChange} >
                </textarea>
                <br/>
                <input type="submit" value="Submit"/>
                <button className="deleteButton" onClick={deletePost}>Delete</button>
            </form>
        </div>
    )
}

export default EditPost
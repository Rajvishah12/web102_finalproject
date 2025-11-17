import { useState } from 'react'
import './CreatePost.css'
import { supabase } from '../client'

const CreatePost = () => {

    const [post, setPost] = useState({title: "", breed: "", description: ""})

    const handleChange = (event) => {
        const {name, value} = event.target
        setPost( (prev) => {
            return {
                ...prev,
                [name]:value,
            }
        })
    }

    const createPost = async (event) => {
        event.preventDefault()
        await supabase
            .from('FinalPosts')
            .insert({title: post.title, breed: post.breed, description: post.description})
            .select();
        
        window.location = "/";

    }

    return (
        <div>
            {/* <form> */}
                <form onSubmit={createPost}> 
                    {/* onSubmit uses built in HTML5 to check for required field */}
                <label htmlFor="title">Title (Name)*</label> <br />
                <input type="text" id="title" name="title" onChange={handleChange} required/><br />
                <br/>

                <label htmlFor="author">Breed</label><br />
                <input type="text" id="breed" name="breed" onChange={handleChange} /><br />
                <br/>

                <label htmlFor="description">ImageURL</label><br />
                <textarea rows="5" cols="50" id="description" name="description" onChange={handleChange}>
                </textarea>
                <br/>
                <input type="submit" value="Submit"/>
            </form>
        </div>
    )
}

export default CreatePost
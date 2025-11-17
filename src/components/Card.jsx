import { useState } from 'react'
import './Card.css'
import { Link } from 'react-router'
import { supabase } from '../client'


const Card = (props) =>  {

  const [count, setCount] = useState(props.betCount)
  const updateCount = async (event) => {
  event.preventDefault();
  await supabase
    .from('FinalPosts')
    .update({ betCount: count + 1})
    .eq('id', props.id)

  setCount((count) => count + 1);
  }


  return (
    <Link to={'moreInfo/' + props.id}>
      <div className="Card">
          <Link to={'edit/'+ props.id}><button>edit</button></Link>
          <h2 className="title">Name: {props.title}</h2>
          {/* according to instructions, by default, post should only show name, creation date, and upvotes */}
          {/* <h3 className="author">{"Breed: " + props.breed}</h3> */}
          {/* <img className = "dogImage" src={props.description} alt="Dog Image"/> */}
          <p className = "description">{new Date(props.created_at).toLocaleString('en-US')}</p>
          <button className="betButton" onClick={updateCount} >🐶 Up Vote: {count}</button>
      </div>
    </Link>
  );
};

export default Card
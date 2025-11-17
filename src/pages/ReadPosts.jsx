import { useState, useEffect } from 'react'
import Card from '../components/Card'
import { supabase } from '../client'

const ReadPosts = (props) => {

    const [posts, setPosts] = useState([])
    const [sortBy, setSortBy] = useState('created_at')

    useEffect(() => {
        const fetchPosts = async () => {
            const {data} = await supabase
            .from('FinalPosts')
            .select()
            .order(sortBy, { ascending: false });
            setPosts(data)
        }
        fetchPosts()
    }, [props, sortBy])
    
    return (
        <div>
            {/* newest to oldest and most upvotes first */}
            <button onClick={() => setSortBy('created_at')}>Sort by Created Date</button>
            <button onClick={() => setSortBy('betCount')}>Sort by UpVotes</button>
        <div className="ReadPosts">
            {
                posts && posts.length > 0 ?
                [...posts]
                .map((post,index) => 
                    <Card 
                        key={post.id}
                        id={post.id} 
                        title={post.title}
                        breed={post.breed}
                        created_at={post.created_at}
                        description={post.description}
                        betCount={post.betCount}
                    />
                ) : <h2>{'No Challenges Yet 😞'}</h2>
            }
        </div>  
        </div>
    )
}

export default ReadPosts
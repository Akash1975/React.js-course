import { deletePost } from '../../services/PostService'
import '../../style/card.css'

export const Card = ({ curPost, post, setPost }) => {

    // const handleDelete = (id) => {
    //     console.log(id);
    //     const updatedPost = post.filter((curPost) => {
    //         return curPost.id != id
    //     });
    //     setPost(updatedPost)

    // }

    const handleDelete = async (id) => {
        const res = await deletePost(id);
        console.log(res);
        if (res.status === 200) {
            const updatedPost = post.filter((curPost) => {
                return curPost.id !== id
            });
            setPost(updatedPost)
        }
    }



    return (
        <>

            <div className="post-card" key={curPost.id}>
                <h1 className="post-user">User ID: {curPost.userId}</h1>
                <h1 className="post-title">{curPost.title}</h1>
                <p className="post-body">{curPost.body}</p>
                <button>Edit</button>
                <button style={{ backgroundColor: "red" }} onClick={() => handleDelete(curPost.id)}>Delete</button>
            </div>
        </>
    )
}
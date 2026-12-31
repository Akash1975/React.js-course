import { useState } from "react";
import { Card } from "../components/UI/Card";
import { Posts } from "../components/Utils/Posts";
import { AddPost } from "../components/UI/AddPost";

export const GetData = () => {

    const [post, setPost] = useState([])



    return (
        <>
            <Posts setPost={setPost} />
            <AddPost />


            <ul className="post-container">
                {
                    post.filter((curPost, index, arr) => {
                        return index === arr.findIndex(
                            (item) => {
                                return item.userId === curPost.userId
                            });
                    })
                        .map((curPost) => {
                            return (
                                <Card key={curPost.id} curPost={curPost} post={post} setPost={setPost} />
                            )

                        })
                }
            </ul>
        </>
    )
}
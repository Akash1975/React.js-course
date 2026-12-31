import { useEffect, useState } from "react";
import { getPost } from "../../services/PostService";
import "../../style/posts.css";

export const Posts = ({ setPost }) => {

    const [loading, setLoading] = useState(true);

    const todoData = async () => {
        try {
            await new Promise((resolve) => {
                setTimeout(resolve, 1000);
            });

            const response = await getPost();

            setPost(response.data);

            console.log(response.data);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        todoData();
    }, []);

    return (
        <>
            {
                loading && (
                    <h1 className="loading-text">
                        Loading Posts...
                    </h1>
                )
            }
        </>
    );
};
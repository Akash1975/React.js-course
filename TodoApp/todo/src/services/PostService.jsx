import axios from "axios";

const api = axios.create({
    baseURL : "https://jsonplaceholder.typicode.com"
});

//get req

export const getPost = () =>{
    return api.get("/posts");
};
//post req
//update req


//delete req

export const deletePost = (id)=>{
    return api.delete(`/posts/${id}`);
}
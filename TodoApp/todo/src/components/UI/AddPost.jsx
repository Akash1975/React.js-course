import '../../style/card.css'

export const AddPost = () => {
    return (
        <>
            <div className="form-container">
                <input
                    type="text"
                    placeholder="Enter the post title"
                    required
                />
                <input
                    type="text"
                    placeholder="Enter the post"
                    required
                />
                <button className="edit-btn">Edit</button>
                <button className="submit-btn">Add</button>
            </div>
        </>
    )
}
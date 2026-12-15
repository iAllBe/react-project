import PostItem from "./PostItem.jsx";

const PostList = ({posts, title}) => {
    return (
        <>
            <h1>{title}</h1>
            {posts.map(post => (
                <PostItem
                    title={post.title}
                    body={post.body}
                    key={post.id}
                />
            ))}
        </>
    )
}

export default PostList
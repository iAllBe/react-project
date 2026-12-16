import MyButton from "./UI/button/MyButton.jsx";

const PostItem = ({title, body}) => {
    return (
        <>
            <div className="post">
                <div className="post__content">
                    <strong>{title}</strong>
                    <div>{body}</div>
                </div>
                <div className="post__btns">
                    <MyButton>Удалить</MyButton>
                </div>
            </div>
        </>
    )
}

export default PostItem
import './styles/App.css'
import {useState} from "react";
import PostList from "./components/PostList.jsx";

function App() {
    const [posts, setPosts] = useState([
        {id: 1, title: "Заголовок 1", body: "Описание 1"},
        {id: 2, title: "Заголовок 2", body: "Описание 2"},
        {id: 3, title: "Заголовок 3", body: "Описание 3"},
    ]);

    const [post, setPost] = useState({title: "", body: ""})

    const createPost = (e) => {
        e.preventDefault();
        setPosts([...posts.push({...post, id: Date.now()})]);
    }

    return (
        <>
            <form>
                <input
                    type={post.title}
                    placeholder="Заголовок"
                    onChange={(e) => setPost({...post, title: e.target.value})}
                />
                <input
                    type={post.body}
                    placeholder="Описание"
                    onChange={(e) => setPost({...post, body: e.target.value})}
                />
                <button
                    onClick={createPost}
                >Сохранить
                </button>
            </form>
            <div className="App">
                <PostList
                    posts={posts}
                    title={"Список постов"}
                />
            </div>
        </>
    )
}

export default App

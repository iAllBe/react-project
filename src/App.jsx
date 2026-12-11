import './styles/App.css'
import PostItem from "./components/PostItem.jsx";
import {useState} from "react";

function App() {
    const [posts, setPost] = useState([
        {id: 1, title: "Заголовок 1", body: "Описание 1"},
        {id: 2, title: "Заголовок 2", body: "Описание 2"},
        {id: 3, title: "Заголовок 3", body: "Описание 3"},
    ]);

    return (
        <>
            <h1>Список постов</h1>
            <div className="App">
                {posts.map(post => (
                    <PostItem
                        title={post.title}
                        body={post.body}
                        key={post.id}
                    />
                ))}
            </div>
        </>
    )
}

export default App

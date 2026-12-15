import './styles/App.css'
import {useState} from "react";
import PostList from "./components/PostList.jsx";

function App() {
    const [posts, setPost] = useState([
        {id: 1, title: "Заголовок 1", body: "Описание 1"},
        {id: 2, title: "Заголовок 2", body: "Описание 2"},
        {id: 3, title: "Заголовок 3", body: "Описание 3"},
    ]);

    return (
        <>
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

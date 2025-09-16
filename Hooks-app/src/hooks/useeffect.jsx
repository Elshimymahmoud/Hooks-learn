import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchedata = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/posts"
        );
        setPosts(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchedata();
  }, []);

  return (
    <div>
      <h1>Posts</h1>
      <li>
        <ul>
          {posts.map((eo) => (
            <li key={eo.id}>{eo.title}</li>
          ))}
        </ul>
      </li>
    </div>
  );
}

export default App;

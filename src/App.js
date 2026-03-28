import React, {useState} from "react";
import { FaRegUserCircle, FaRegHeart, FaHeart, FaRegComment, FaShareAlt } from "react-icons/fa";
function App() {
  const [like, setLike] = useState(false);
  const [count, setCount] = useState(0);
  const imgUrl = "https://images.unsplash.com/photo-1528329140527-75853b1e1650?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  const handlelikes = () => {
    if(!like){
      setLike(true);
      setCount(count + 1);
    }else{
      setLike(false);
      setCount(count - 1);
    }
  }
  return (
    <>
      <div className='main-container'>
        <h1 className="text-info">POST LIKE APP</h1>
        <h4>Likes Count : {count}</h4>
        <div className="card" style={{width: "18rem"}}>
          <div className="card-header"><FaRegUserCircle /> userName</div>
            <img src={imgUrl} alt="post-img" height={"300px"} width={"100%"} onDoubleClick={handlelikes}/>
          <div className="card-footer">
            {like? (
              <FaHeart size={30} className="text-danger" onClick={handlelikes} style={{cursor: "pointer"}}/>
            ) : (
              <FaRegHeart size={30} onClick={handlelikes} style={{cursor: "pointer"}}/>
            )}
            &nbsp;&nbsp;
            <FaRegComment size={30} />
            &nbsp;
            <FaShareAlt size={30} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

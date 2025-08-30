import React, { useEffect, useState } from 'react'
import axios from "axios";
import styles from "./app.module.css"

const App = () => {

  // let [count, setCount] = useState(0);

  // let foo = () => {
  //   setCount(++count)
  //   console.log("count", count);
  // };

  // useEffect(() => {
  //   console.log("API Calling ");

  // }, []);

  let [userName, setUserName] = useState("");
  let [userObj, setUserObj] = useState({});

  let searchUser = async () => {
    console.log(userName)

    try {
      if (!userName) {
        alert("Invalid Username");
        return;
      }
      let response = await axios.get(`https://api.github.com/users/${userName}`)
      console.log(response.data);
      setUserObj({ ...response.data });

    } catch (error) {
      alert(error.message)

    }
  }


  return (

    // <div>
    //   <button onClick={foo}>Count {count}</button>
    // </div>

    <div>
      <div>
        <h1>GitHub API Calling </h1>
      </div>

      <div>
        <input
          type="text"
          placeholder='Enter Your Github Username'
          onChange={(e) => setUserName(e.target.value)}
        />
        <button
          onClick={searchUser}
        >Search</button>
      </div>
      <div>
        {userObj.login && (
          <div className={styles.usercard}>
            <h2>{userObj.name}</h2>
            <img src={userObj.avatar_url} alt="avatar" width="100" />
            <p>{userObj.bio}</p>
            <p>Followings :{userObj.following}</p>
            <p>Followers :{userObj.followers}</p>
          </div>
        )}

      </div>
    </div>



  );
};

export default App;

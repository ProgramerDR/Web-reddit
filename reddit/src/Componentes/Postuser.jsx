import { useState } from 'react';
import '../CSS/Postuser.css';
import avatar1 from '../img/uno.jpg';

const Postuser = () => {
  const [Postuser] = useState([
    {
      id: 1,
      text: 'blah blah blah blah blah blah blah blah blah blah blah blah',
      avatar: avatar1
    },
    {
      id: 2,
      text: 'bleh bleh bleh bleh bleh bleh bleh bleh bleh bleh bleh bleh',
      avatar: avatar1
    }
  ]);

  return (
    <div className="user-posts-container">
      {Postuser.map((post) => (
        <div key={post.id} className="user-post-card">
          <img src={post.avatar} alt="avatar" className="user-avatar" />
          
          <div className="user-post-content">
            <p className="user-post-text">{post.text}</p>
          </div>

          <button className="view-replies-btn">Ver respuestas</button>
        </div>
      ))}
    </div>
  );
};

export default Postuser;
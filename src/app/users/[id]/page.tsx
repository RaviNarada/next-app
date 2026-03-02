'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export default function UserPostsPage() {
  const params = useParams();
  const userId = params.id;

  const [posts, setPosts] = useState<Post[]>([]);

  
    if (!userId) return;
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => setPosts(data));
  

  return (
    <div className={styles.container}>
      <Link href="/users" className={styles.backButton}>← Back to Users</Link>


      <div className={styles.postsSection}>
        <h2 >Posts ({posts.length})</h2>
        <ul className={styles.postsList}>
          {posts.map((post) => (
            <li key={post.id} className={styles.postItem}>
              <p >Post ID: {post.id}</p>
              <p >{post.title}</p>
              <p >{post.body}...</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}






















 // const [user, setUser] = useState<User | null>(null);

    //fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    //  .then((res) => res.json())
    //  .then((data) => setUser(data));

{/* 
      {user && (
        <div className={styles.userHeader}>
          <div>
            <p className={styles.userId}>User ID: {user.id}</p>
            <p className={styles.userName}>Name:{user.name}</p>
            <p className={styles.userEmail}>Email: {user.email}</p>
          </div>
        </div>
      )} */}
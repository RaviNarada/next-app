'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);


    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data));

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Users</h1>
      <ul className={styles.list}>
        {users.map((user) => (
          <li key={user.id} className={styles.listItem}>
            <div className={styles.userInfo}>
              <div className={styles.userDetails}>
                <p className={styles.userName}><strong>Name:</strong> {user.name}</p>
                <p className={styles.userEmail}><strong>Email:</strong> {user.email}</p>
                <p className={styles.userCompany}><strong>Company:</strong> {user.company.name}</p>
              </div>
              <Link href={`/users/${user.id}`}>
                View Posts
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


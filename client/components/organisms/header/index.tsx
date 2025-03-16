import Link from 'next/link';
import styles from './Header.module.scss';

import React from 'react'
import { useAuth } from '@/context/authContext';

const Header = () => {

    const { user, logout } = useAuth();

  return (
    <header className={styles.wrapper}>
      <Link href="/login">Login</Link>
        {
            user ? <button onClick={logout}>Logout</button> :
            <>
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
            </>
        }
    </header>
  )
}

export default Header;
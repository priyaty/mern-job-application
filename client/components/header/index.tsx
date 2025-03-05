import { useAuth } from '../../context/authContext';
import Link from 'next/link';
import styles from './Header.module.scss';

import React from 'react'

const Header = () => {

    const { user, logout } = useAuth();

  return (
    <header className={styles.wrapper}>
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
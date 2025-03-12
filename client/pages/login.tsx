import LoginTemplate from '@/components/templates/login-template'
import { useAuth } from '@/context/authContext';
import Head from 'next/head'
import React from 'react'

const Login = () => {

  const { login } = useAuth();

  return (
    <>
      <Head>
        <title>Login page</title>
      </Head>
      <LoginTemplate handleSubmit={login} />
    </>
  )
}

export default Login
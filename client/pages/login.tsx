import LoginTemplate from '@/components/templates/login-template'
import { useAuth } from '@/context/authContext';
import Head from 'next/head'
import React from 'react'

const Login = () => {

  const { login, loginErrorStatus } = useAuth();

  return (
    <>
      <Head>
        <title>Login page</title>
      </Head>
      <LoginTemplate handleSubmit={login} response={loginErrorStatus} />
    </>
  )
}

export default Login
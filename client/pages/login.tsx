import LoginTemplate from '@/components/templates/login-template'
import { useAuth } from '@/context/authContext';
import Head from 'next/head'
import React, { useEffect } from 'react'

const Login = () => {

  const { login, loginErrorStatus, resetLoginError } = useAuth();

  useEffect(() => {
    return () => {
      resetLoginError();
    }
  }, [])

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
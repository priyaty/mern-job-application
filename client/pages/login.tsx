import LoginTemplate from '@/components/templates/login-template'
import Head from 'next/head'
import React from 'react'

const Login = () => {
  return (
    <>
      <Head>
        <title>Login page</title>
      </Head>
      <LoginTemplate />
    </>
  )
}

export default Login
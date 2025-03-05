import RegisterTemplate from '@/components/templates/register-template'
import Head from 'next/head'
import React from 'react'

const Register = () => {

  return (
    <>
      <Head>
        <title>Register page</title>
      </Head>
      <RegisterTemplate />
    </>
  )
}

export default Register
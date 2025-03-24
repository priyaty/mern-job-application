import { PageTransition } from '@/components/layouts/page-transition';
import LoginTemplate from '@/components/templates/login-template'
import { useAuth } from '@/context/authContext';
import withNoAuth from '@/server-functions/withNoAuth';
import Head from 'next/head'
import React, { useEffect } from 'react'

const Login = () => {
  const { login, loginErrorStatus, resetLoginError, setTokenValidity } = useAuth();

  useEffect(() => {
    setTokenValidity(false)

    return () => {
      resetLoginError();
    }
  }, []);

  return (
    <>
      <Head>
        <title>Login page</title>
      </Head>
      <PageTransition>
        <LoginTemplate handleSubmit={login} response={loginErrorStatus} />
      </PageTransition>
    </>
  )
}

export const getServerSideProps = withNoAuth(async () => {
  return {
    props: {}, // Pass any props if needed
  };
});

export default Login;
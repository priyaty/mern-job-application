import Loader from '@/components/atoms/loader';
import { PageTransition } from '@/components/layouts/page-transition';
import LoginTemplate from '@/components/templates/login-template'
import { useAuth } from '@/context/authContext';
// import withNoAuth from '@/server-functions/withNoAuth';
import Head from 'next/head'
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'

const Login = () => {
  const { login, loginErrorStatus, resetLoginError, checkAuth, user, loading, setTokenValidity } = useAuth();

  const router = useRouter();

  useEffect(() => {
    checkAuth();

    return () => {
      resetLoginError();
    }
  }, []);

  useEffect(() => {
    if(user) {
      router.push('/job-listing')
      return;
    }
    setTokenValidity(false)
  }, [user])

  return (
    <>
      {/* {loading && <p>Loging page is loading</p>} */}
      {loading && <Loader />}
      {!loading && !user && <>
        <Head>
          <title>Login page</title>
        </Head>
        <PageTransition>
          <LoginTemplate handleSubmit={login} response={loginErrorStatus} />
        </PageTransition>
      </>}
    </>
  )
}

// Works with http-only cookies, not authorization token
// export const getServerSideProps = withNoAuth(async () => {
//   return {
//     props: {}, // Pass any props if needed
//   };
// });

export default Login;
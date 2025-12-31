import RegisterTemplate from '@/components/templates/register-template'
import { baseURL, messageWaitTime, secretKey } from '@/utils/constant'
import axios from 'axios'
import Head from 'next/head'
import React, { useEffect, useState } from 'react'
import CryptoJS from 'crypto-js';
import { GenericObjectType } from '@/types/generic.types'
import { PageTransition } from '@/components/layouts/page-transition'
// import withNoAuth from '@/server-functions/withNoAuth'
import { useAuth } from '@/context/authContext'
import { useRouter } from 'next/router'

const Register = () => {
  const [ requestStatus, setRequestStatus ] = useState<{
    status?: number;
    message?: string;
    errors?: GenericObjectType[] | string;
  }>({});

  const [ userRegistered, setUserRegistered ] = useState<boolean>(false);

    const { checkAuth, user, loading } = useAuth();
  
    const router = useRouter();
  
    useEffect(() => {
      checkAuth();
    }, []);
  
    useEffect(() => {
      if(user) router.push('/');
    }, [user])

  const handleRegisterData = (data: GenericObjectType) => {

    // if there is no internet connection
    if (!navigator.onLine) {
      setRequestStatus({
        status: 100,
        errors: 'connection error',
        message:'Connection Error. Please check your connection.'
      })
      return;
    }

    const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();
    
    axios.post(`${baseURL}/api/v1/user/register`, {
      data: encryptedData
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then(response => {
      // console.log('response', response, response.data)
      // show success message
      setRequestStatus({
        status: response.status,
        message: response.data.msg
      })

      // router.push('/login')
      setUserRegistered(true)
    })
    .catch(error => {

      if(error.response.data.msg) {
        setRequestStatus({
          status: error.response.status,
          errors: "some error",
          message: error.response.data.msg
        });

        return;
      }

      // user already exists
      setRequestStatus({
        status: error.response.status,
        errors: error.response.data.errors,
      });

    })
  }

  useEffect(() => {
    if (requestStatus.errors || requestStatus.message || requestStatus.status) {
      const timeout = setTimeout(() => {
        setRequestStatus({});
      }, messageWaitTime);
  
      return () => clearTimeout(timeout); // Cleanup the timeout
    }
  }, [requestStatus.errors, requestStatus.message, requestStatus.status]);

  return (
    <>
    {!loading && !user && <>
      <Head>
        <title>Register page</title>
      </Head>
      <PageTransition>
        <RegisterTemplate handleSubmit={handleRegisterData} response={requestStatus} registrationStatus={userRegistered} />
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

export default Register
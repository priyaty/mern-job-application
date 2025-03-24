import RegisterTemplate from '@/components/templates/register-template'
import { baseURL, secretKey } from '@/utils/constant'
import axios from 'axios'
import Head from 'next/head'
import React, { useState } from 'react'
import CryptoJS from 'crypto-js';
import { GenericObjectType } from '@/types/generic.types'
import { useRouter } from 'next/router'
import { PageTransition } from '@/components/layouts/page-transition'
import withNoAuth from '@/server-functions/withNoAuth'

const Register = () => {
  const [ requestStatus, setRequestStatus ] = useState<{
    status?: number;
    message?: string;
    errors?: GenericObjectType[] | string;
  }>({});

  const router = useRouter();

  const [ userRegistered, setUserRegistered ] = useState<boolean>(false);

// encryption here can be skipped when using HTTPS to secure the transmission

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
      // show success message
      setRequestStatus({
        status: response.status,
        message: response.data.msg
      })

      // router.push('/login')
      setUserRegistered(true)
    })
    .catch(error => {
      // console.log(error.response)
      // user already exists
      setRequestStatus({
        status: error.response.status,
        errors: error.response.data.errors,
      })

    })
  }

  return (
    <>
      <Head>
        <title>Register page</title>
      </Head>
      <PageTransition>
        <RegisterTemplate handleSubmit={handleRegisterData} response={requestStatus} registrationStatus={userRegistered} />
      </PageTransition>
    </>
  )
}

export const getServerSideProps = withNoAuth(async () => {
  return {
    props: {}, // Pass any props if needed
  };
});

export default Register
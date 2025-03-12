import RegisterTemplate from '@/components/templates/register-template'
import { baseURL, secretKey } from '@/utils/constant'
import axios from 'axios'
import Head from 'next/head'
import React, { useState } from 'react'
import CryptoJS from 'crypto-js';
import { GenericObjectType } from '@/types/generic.types'

const Register = () => {
  const [ requestStatus, setRequestStatus ] = useState<{
    status?: number;
    message?: string;
    errors?: GenericObjectType[];
  }>({});

// encryption here can be skipped when using HTTPS to secure the transmission

  const handleRegisterData = (data: GenericObjectType) => {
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
    })
    .catch(error => {
      // console.log("some error at the time of registering", error);
      
      // error.response.data.errors has a list of errors along with the field names
      // console.log(error.response.status);
      
      // user already exists
      setRequestStatus({
        status: error.response.status,
        errors: error.response.data.errors
      })
    })
  }

  return (
    <>
      <Head>
        <title>Register page</title>
      </Head>
      <RegisterTemplate handleSubmit={handleRegisterData} response={requestStatus} />
    </>
  )
}

export default Register
import RegisterTemplate from '@/components/templates/register-template'
import { baseURL, secretKey } from '@/utils/constant'
import axios from 'axios'
import Head from 'next/head'
import React, { useState } from 'react'
import CryptoJS from 'crypto-js';
import { UserDataTypes } from '@/components/templates/register-template/RegisterTemplate.types'

const Register = () => {
  const [ requestStatus, setRequestStatus ] = useState<{
    status: number;
    message: string
  }>({
    status: 0,
    message: ""
  });

  const handleRegisterData = (data: UserDataTypes) => {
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
      // user already exists
      setRequestStatus({
        status: error.response.status,
        message: error.response.data.msg
      })
    })
  }

  return (
    <>
      <Head>
        <title>Register page</title>
      </Head>
      <RegisterTemplate handleSubmit={handleRegisterData} status={requestStatus.status} message={requestStatus.message} />
    </>
  )
}

export default Register
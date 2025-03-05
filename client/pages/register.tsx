import RegisterTemplate, { UserDataTypes } from '@/components/templates/register-template'
import { baseURL, secretKey } from '@/utils/constant'
import axios from 'axios'
import Head from 'next/head'
import React from 'react'
import CryptoJS from 'crypto-js';

const Register = () => {

  const handleRegisterData = (data: UserDataTypes) => {
    const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(data), 'secret123').toString();
    console.log(encryptedData);
    
    axios.post(`${baseURL}/api/v1/user/register`, {
      data: encryptedData
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then(response => {
      console.log('success', response.data);
      // show success message
    })
    .catch(error => {
      console.log('Error:', error);

      // user already exists
    })
  }

  return (
    <>
      <Head>
        <title>Register page</title>
      </Head>
      <RegisterTemplate handleSubmit={handleRegisterData} />
    </>
  )
}

export default Register
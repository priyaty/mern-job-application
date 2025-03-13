import React, { useState } from 'react';
import { PageTransition } from '@/components/layouts/page-transition';
import withAuth from '@/hoc/withAuth';
import { ChangePasswordTemplate } from '@/components/templates/change-password-template';
import Head from 'next/head';
import { GenericObjectType } from '@/types/generic.types';
import axios, { AxiosError } from 'axios';
import CryptoJS from 'crypto-js';
import { baseURL, secretKey } from '@/utils/constant';
import { useAuth } from '@/context/authContext';

// display only for logged in users
// NOTE: Please add a loader

const ChangePassword = () => {
    const { userProfileData } = useAuth();

    const [requestStatus, setRequestStatus] = useState<{
      successMessage?: string;
      errorMessage?: string;
      errors?: GenericObjectType[] | string;
    }>({});

    const handlePasswordChange = async (data: GenericObjectType) => {
      if (!navigator.onLine) {
        setRequestStatus({
          errorMessage: "Connection Error. Please check your connection.",
        });
        return;
      }else {

        const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();

        try {
          const response = await axios.put(`${baseURL}/api/v1/user/change-password/${userProfileData?.id}`, {data: encryptedData}, {
            headers: {
              'Content-Type': 'application/json'
            }
          })

          setRequestStatus({
            successMessage: response.data.msg
          });

        } catch(error) {
          const axiosError = error as AxiosError<{ msg: any }>;
          setRequestStatus({
            errorMessage: axiosError.response?.data?.msg
          });
        }
      }
    }

  return (
    <>
     <Head>
        <title>Change Password</title>
    </Head>
      <PageTransition>
        <ChangePasswordTemplate handleSubmit={handlePasswordChange} response={requestStatus} />
      </PageTransition>
    </>
  )
}

export default withAuth(ChangePassword, ['user', 'admin']);
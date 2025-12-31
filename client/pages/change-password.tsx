import React, { useEffect, useState } from 'react';
import { PageTransition } from '@/components/layouts/page-transition';
import withAuth from '@/hoc/withAuth';
import { ChangePasswordTemplate } from '@/components/templates/change-password-template';
import Head from 'next/head';
import { GenericObjectType } from '@/types/generic.types';
import { AxiosError } from 'axios';
import CryptoJS from 'crypto-js';
import { baseURL, messageWaitTime, secretKey } from '@/utils/constant';
import { useOnlineStatus } from '@/hook/useOnlineStatus';
// import { checkToken } from '@/server-functions/checkToken';
// import { GetServerSideProps } from 'next';

// display only for logged in users
// NOTE: Please add a loader

const ChangePassword = () => {
    const [requestStatus, setRequestStatus] = useState<{
      successMessage?: string;
      errorMessage?: string;
      infoMessage?: string;
      errors?: GenericObjectType[] | string;
    }>({});

    const { isOnline, onlineMessageStatus } = useOnlineStatus();

    const handlePasswordChange = async (data: GenericObjectType) => {

      if(!isOnline){
        setRequestStatus({
          errorMessage: 'Connection Error. Could not update. Please try after some time.'
        });
        return;
      }
      
      const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();

      
      try {
        let token = localStorage.getItem("accessToken");
        const response = await fetch(`${baseURL}/api/v1/user/change-password`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            "Authorization": `Bearer ${token}`,
          },
          credentials: 'include',
          body: JSON.stringify({ data: encryptedData })
        })

        const responseData = await response.json();

        setRequestStatus({
          successMessage: responseData.msg
        });

      } catch(error) {
        const axiosError = error as AxiosError<{ msg: any }>;
        setRequestStatus({
          errorMessage: axiosError.response?.data?.msg
        });
      }
    }

    useEffect(() => {
      if(onlineMessageStatus){
        setRequestStatus({
          infoMessage: 'Internet restored. You can now retry.'
        })
  
        setTimeout(() => {
          setRequestStatus({})
        }, 3000);
      }
    }, [onlineMessageStatus])

    useEffect(() => {
      if (requestStatus.errors || requestStatus.errorMessage || requestStatus.infoMessage || requestStatus.successMessage) {
        const timeout = setTimeout(() => {
          setRequestStatus({});
        }, messageWaitTime);
    
        return () => clearTimeout(timeout); // Cleanup the timeout
      }
    }, [requestStatus.errors, requestStatus.errorMessage, requestStatus.infoMessage, requestStatus.successMessage]);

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

// export const getServerSideProps: GetServerSideProps = checkToken;

export default withAuth(ChangePassword, ['user', 'admin']);
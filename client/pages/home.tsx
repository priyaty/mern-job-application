// for admin view only

import Button from '@/components/molecules/button';
import { useAuth } from '@/context/authContext';
import withAuth from '@/hoc/withAuth'
import { checkToken } from '@/server-functions/checkToken';
import { GetServerSideProps } from 'next';
import React from 'react'

const Home = () => {
    const { user } = useAuth();

  return (
    <div>
      home page
        <Button buttonCopy='Profile page' href={`/user-profile/${user?.id}`} />
        {user?.userType === "admin" && <Button buttonCopy='Add Job' href={`/job-add`} />}
        {<Button buttonCopy='Change Password' href={`/change-password`} />}
        <Button buttonCopy='View Jobs' href={`/job-listing`} />
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = checkToken;

export default withAuth(Home, ['user', 'admin']);
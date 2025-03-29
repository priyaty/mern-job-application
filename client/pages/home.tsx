// for admin view only

import Button from '@/components/molecules/button';
import { useAuth } from '@/context/authContext';
import withAuth from '@/hoc/withAuth'
// import { checkToken } from '@/server-functions/checkToken';
// import { GetServerSideProps } from 'next';
import React from 'react'

const Home = () => {
    const { user, userProfileData } = useAuth();

  return (
    <div>
      <h1 className='h1'>Hello! { userProfileData?.firstName }</h1>
        <Button href={`/user-profile/${user?.id}`}>Profile page</Button>
        {user?.userType === "admin" && <Button href={`/job-add`}>Add Job</Button>}
        {<Button href={`/change-password`}>Change Password</Button>}
        <Button href={`/job-listing`}>View Jobs</Button>
    </div>
  )
}

// export const getServerSideProps: GetServerSideProps = checkToken;

export default withAuth(Home, ['user', 'admin']);
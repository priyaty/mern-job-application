// for admin view only

import Button from '@/components/molecules/button';
import { useAuth } from '@/context/authContext';
import withAuth from '@/hoc/withAuth'
import React from 'react'

const Home = () => {
    const { user } = useAuth();

  return (
    <div>
        <Button buttonCopy='Profile page' href={`/user-profile/${user?.id}`} />
        {user?.userType === "admin" && <Button buttonCopy='Update Job' href={`/job-update`} />}
        {user?.userType === "admin" && <Button buttonCopy='Add Job' href={`/job-add`} />}
        <Button buttonCopy='View Jobs' href={`/job-listing`} />
    </div>
  )
}

export default withAuth(Home, ['user', 'admin']);
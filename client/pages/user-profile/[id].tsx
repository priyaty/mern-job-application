import React from 'react';
import { useRouter } from 'next/router';
import withAuth from '../../hoc/withAuth'
import ProfileTemplate from '@/components/templates/profile-template'

// display only for logged in users

const UserProfile = () => {
  const router = useRouter();
  const { id } = router.query as { id: string };

  return (
    <>
      {id && <ProfileTemplate id={id} />}
    </>
  )
}

export default withAuth(UserProfile, ['user', 'admin']);
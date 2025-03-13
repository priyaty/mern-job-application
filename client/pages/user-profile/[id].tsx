import React from 'react';
import { useRouter } from 'next/router';
import withAuth from '../../hoc/withAuth'
import ProfileTemplate from '@/components/templates/profile-template'
import { PageTransition } from '@/components/layouts/page-transition';

// display only for logged in users
// NOTE: Please add a loader

const UserProfile = () => {
  const router = useRouter();
  const { id } = router.query as { id: string };

  return (
    <>
      {id && 
      <PageTransition>
        <ProfileTemplate id={id} />
      </PageTransition>
      }
    </>
  )
}

export default withAuth(UserProfile, ['user', 'admin']);
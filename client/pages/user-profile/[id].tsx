import React from 'react';
import { useRouter } from 'next/router';

// display only for logged in users

const UserProfile = () => {
    const router = useRouter();
  const { id } = router.query;

  return (
    <div>UserProfile id: {id}</div>
  )
}

export default UserProfile;
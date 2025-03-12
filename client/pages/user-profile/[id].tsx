import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import withAuth from '../../hoc/withAuth'
import { GenericObjectType } from '@/types/generic.types';
import axios from 'axios';
import { baseURL } from '@/utils/constant';

// display only for logged in users

const UserProfile = () => {
  const [ user, setUser ] = useState<GenericObjectType | null>(null);
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if(id){
      axios.get(`${baseURL}/api/v1/user/user-profile/${id}`, { withCredentials: true })
      .then(response => {
        console.log('success', response);
        
        // setUser()
      })
      .catch(error => {
        console.log('Error', error)
      })
    }
  }, [id])

  return (
    <div>UserProfile id: {id}</div>
  )
}

export default withAuth(UserProfile, ['user']);
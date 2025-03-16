import { useAuth } from "@/context/authContext";
import { GenericObjectType } from "@/types/generic.types";
import { baseURL } from "@/utils/constant";
import axios from "axios";
import { useEffect, useState } from "react";
// import { getDataSingleUserData } from "./ProfileTemplate.server";

export const useProfileTemplate = (id: string) => {
  const [user, setUser] = useState<GenericObjectType | null>(null);
  const [newData, setNewData] = useState<GenericObjectType | null>(null);
  const [disableSubmit, setDisableSubmit] = useState(true);
  const [successState, setSuccessState] = useState<string | null>(null);

  const { logout, handleUserProfileData, userProfileData } = useAuth();

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value: inputValue } = e.target;
    const data: GenericObjectType = { ...user };
    data[name] = inputValue;
    setNewData(data);
  };

  // newData, {
  //   withCredentials: true,
  // }

  const handleSubmit = async () => {
    // axios
    //   .put(`${baseURL}/api/v1/user/update-user/${id}`, newData, {
    //     withCredentials: true,
    //   })
    // .then((response) => {
    //   setSuccessState(response.data.msg);
    //   setDisableSubmit(true);

    //   setUser(newData);
    //   console.log('data received', newData)
    //   handleUserProfileData({...newData});
    //   setTimeout(() => {
    //     setSuccessState(null);
    //   }, 3000);
    // })
    // .catch((error) => console.error(error));

    try {
      const response = await fetch(`${baseURL}/api/v1/user/update-user/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(newData)
      });
  
      const responseData = await response.json();

      setSuccessState(responseData.data.msg);
      setDisableSubmit(true);
      setUser(newData);
      handleUserProfileData({...newData});
      setTimeout(() => {
        setSuccessState(null);
      }, 3000);
  
    } catch (error) {
      console.error(error)
    }
      
  };

  const handleDeleteAccount = () => {
    console.log("delete account");

    // A popup should appear to confirm the deletion of account
    axios
      .delete(`${baseURL}/api/v1/user/delete-user/${id}`, {
        withCredentials: true,
      })
      .then(() => {
        logout();
      })
      .catch((error) => {
        console.error("Error deleting account", error);
      });
  };

  useEffect(() => {
    setUser(userProfileData);
  }, [id, userProfileData]); // Re-fetch data if `id` changes

  useEffect(() => {
    const handleChanged: boolean | null =
      user &&
      newData &&
      Object.keys(user).some(
        (key) => newData[key].trim() !== user[key] && newData[key].trim() !== ""
      );

    handleChanged !== null && setDisableSubmit(!handleChanged);
  }, [newData, user]);

  return {
    onChangeHandler,
    handleSubmit,
    handleDeleteAccount,
    user,
    disableSubmit,
    successState,
  };
};

import { useAuth } from "@/context/authContext";
import { GenericObjectType } from "@/types/generic.types";
import { baseURL } from "@/utils/constant";
import { useOnlineStatus } from "@/utils/useOnlineStatus";
import { useEffect, useState } from "react";

export const useProfileTemplate = (id: string) => {
  const [user, setUser] = useState<GenericObjectType | null>(null);
  const [newData, setNewData] = useState<GenericObjectType | null>(null);
  const [disableSubmit, setDisableSubmit] = useState(true);
  const [successState, setSuccessState] = useState<string>("");
  const [ errorMessage, setErrorMessage ] = useState<string>("");

  const { logout, handleUserProfileData, userProfileData } = useAuth();
  const { isOnline, onlineMessageStatus } = useOnlineStatus();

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

    if(!isOnline){
      setErrorMessage('Connection Error. Could not update. Please try after some time.');
      return;
    }

    try {
      const response = await fetch(`${baseURL}/api/v1/user/update-user`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(newData)
      });

      if(!response.ok) {
        throw new Error();
      }
  
      const responseData = await response.json();

      setSuccessState(responseData.msg);
      setDisableSubmit(true);
      setUser(newData);
      handleUserProfileData({...newData});
      setTimeout(() => {
        setSuccessState("");
      }, 3000);
  
    } catch (error) {
      logout();
    }  
  };

  const handleDeleteAccount = async () => {
    console.log("delete account");

    // A popup should appear to confirm the deletion of account
    // axios
    //   .delete(`${baseURL}/api/v1/user/delete-user`, {
    //     withCredentials: true,
    //   })
    //   .then(() => {
    //     logout();
    //   })
    //   .catch((error) => {
    //     console.error("Error deleting account", error);
    //   });

    try {
      const response = await fetch(`${baseURL}/api/v1/user/update-user`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      if(!response.ok) {
        throw new Error();
      }

      logout();

    } catch (error) {
      logout();
    }
  };

  useEffect(() => {
    if(onlineMessageStatus){
      setErrorMessage('');
      setSuccessState('Internet restored. You can now retry.');

      setTimeout(() => {
        setSuccessState("");
      }, 3000);
    }
  }, [onlineMessageStatus])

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
    errorMessage
  };
};

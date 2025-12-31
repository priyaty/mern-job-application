import { useAuth } from "@/context/authContext";
import { GenericObjectType } from "@/types/generic.types";
import { baseURL, messageWaitTime } from "@/utils/constant";
import { useOnlineStatus } from "@/hook/useOnlineStatus";
import { useEffect, useReducer } from "react";
import { profileInitialState, profileReducer } from "./ProfileTemplate.state";

export const useProfileTemplate = (id: string) => {
  const [ state, dispatch ] = useReducer(profileReducer, profileInitialState);
  const { user, newData, disableSubmit, successState, errorMessage } = state;

  const { logout, handleUserProfileData, userProfileData } = useAuth();
  const { isOnline, onlineMessageStatus } = useOnlineStatus();

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value: inputValue } = e.target;
    const data: GenericObjectType = { ...user };
    data[name] = inputValue;
    dispatch({ type: 'set-new-data', payload: data })
  };

  // newData, {
  //   withCredentials: true,
  // }

  const handleSubmit = async () => {

    if(!isOnline){
      dispatch({ type: 'set-error-message', payload: 'Connection Error. Could not update. Please try after some time.' })
      return;
    }

    try {
      let token = localStorage.getItem("accessToken");

      const response = await fetch(`${baseURL}/api/v1/user/update-user`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', "Authorization": `Bearer ${token}` },
        credentials: 'include',
        body: JSON.stringify(newData)
      });

      if(!response.ok) {
        throw new Error();
      }
  
      const responseData = await response.json();

      dispatch({ type: 'set-success-state', payload: responseData.msg })
      dispatch({ type: 'set-disable-submit', payload: true })
      dispatch({ type: 'set-user', payload: newData })
      handleUserProfileData({...newData});
      setTimeout(() => {
        dispatch({ type: 'set-success-state', payload: "" })
      }, 3000);
  
    } catch (error) {
      logout();
    }  
  };

  const handleDeleteAccount = async () => {
    // console.log("delete account");

    // A popup should appear to confirm the deletion of account
    if(!isOnline){
      dispatch({ type: 'set-error-message', payload: 'Connection Error. Could not update. Please try after some time.' })
      return;
    }

    try {
      let token = localStorage.getItem("accessToken");
      const response = await fetch(`${baseURL}/api/v1/user/delete-user`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', "Authorization": `Bearer ${token}` },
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
      dispatch({ type: 'set-error-message', payload: "" })
      dispatch({ type: 'set-success-state', payload: 'Internet restored. You can now retry.' })

      setTimeout(() => {
        dispatch({ type: 'set-success-state', payload: "" })
      }, 3000);
    }
  }, [onlineMessageStatus])

  useEffect(() => {
    dispatch({ type: 'set-user', payload: userProfileData })
  }, [id, userProfileData]); // Re-fetch data if `id` changes

  useEffect(() => {
    const handleChanged: boolean | null =
      user &&
      newData &&
      Object.keys(user).some(
        (key) => newData[key].trim() !== user[key] && newData[key].trim() !== ""
      );

    handleChanged !== null && dispatch({ type: 'set-disable-submit', payload: !handleChanged });
  }, [newData, user]);

    useEffect(() => {
      if(successState !== ""){
        const timeout = setTimeout(() => {
          dispatch({ type: 'set-success-state', payload: "" })
        }, messageWaitTime);
  
        return () => clearTimeout(timeout); // Cleanup the timeout
      }
    }, [successState])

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

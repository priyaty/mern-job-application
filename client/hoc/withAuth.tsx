// This file protects the routes from unauthaurized access

import React, { ReactNode, useEffect } from "react";
import { useAuth } from "../context/authContext";
import { useRouter } from "next/router";

interface WithAuthProps {
    children: ReactNode;
}

const withAuth = <P extends object>( WrapperComponent: React.ComponentType<P>, roles: string[] = [] ) => {
    const ComponentWithAuth: React.FC<P & WithAuthProps> = (props) => {
        const { user, loading, checkAuth, logout } = useAuth();
        const router = useRouter();

        useEffect(() => {
            checkAuth();
        }, []);

        useEffect(() => {
            if(!loading && !user){
                router.push('/login');
                logout();
            }else if(!loading && roles.length && !roles.includes(user!.userType)){
                // show an alert if possible to tell that the user is not authaurized to visit this page
                alert('You are not authorized.')
                // router.push('/job-listing')         // temp
            }
        // }, [user, roles, router, loading])
        }, [user, roles, loading])

        // if(!user || (roles.length && !roles.includes(user.userType))){
        //     return null
        // }

        if (loading) return <h1>Loading Page...</h1>;

        return <WrapperComponent {...props} />
    }

    return ComponentWithAuth;
}

export default withAuth;
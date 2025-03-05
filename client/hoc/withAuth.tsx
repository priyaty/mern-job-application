// This file protects the routes from unauthaurized access

import React, { ReactNode, useEffect } from "react";
import { useAuth } from "../context/authContext";
import { useRouter } from "next/router";

interface WithAuthProps {
    children: ReactNode;
}

const withAuth = <P extends object>( WrapperComponent: React.ComponentType<P>, roles: string[] = [] ) => {
    const ComponentWithAuth: React.FC<P & WithAuthProps> = (props) => {
        const { user } = useAuth();
        const router = useRouter();

        useEffect(() => {
            console.log(user);
            
            if(!user){
                router.push('/login');
            }else if(roles.length && !roles.includes(user.role)){
                // show an alert if possible to tell that the user is not authaurized to visit this page
                alert('You are not visit the page')
                router.push('/')
            }
        }, [user, roles, router])

        if(!user || (roles.length && !roles.includes(user.role))){
            return null
        }

        return <WrapperComponent {...props} />
    }

    return ComponentWithAuth;
}

export default withAuth;
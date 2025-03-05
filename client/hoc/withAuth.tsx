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
            if(!user){
                router.push('/login');
            }else if(roles.length && !roles.includes(user.role)){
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
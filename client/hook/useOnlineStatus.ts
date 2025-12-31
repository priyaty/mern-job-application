import { useEffect, useState } from "react"

export const useOnlineStatus = () => {
    const [ isOnline, setIsOnline ] = useState<boolean>(false);
    const [ wasOffline, setWasOffline ] = useState<boolean>(false);
    const [ onlineMessageStatus, setOnlineMessageStatus ] = useState(false);

    // ✅ Check if internet is available on page load
    useEffect(() => {
        if(!navigator.onLine){
            setIsOnline(false)
        }

        const handleOnline = () => {
            setIsOnline(true);
            
            if (wasOffline) {
                setOnlineMessageStatus(true);
                setTimeout(() => setOnlineMessageStatus(false), 3000);
            }

            setWasOffline(false);
        }

        const handleOffline = () => {
            setIsOnline(false);
            setWasOffline(true)
        }

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // ✅ Clean up
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        }

    }, [wasOffline]);

    useEffect(() => {
        setIsOnline(navigator.onLine)
    }, [])

    return { isOnline, onlineMessageStatus }
}
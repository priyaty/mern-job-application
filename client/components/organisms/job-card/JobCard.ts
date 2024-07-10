import { useEffect, useState } from "react";
import { JobCardDataProps } from "./JobCard.types";

export const useJobCard = (data: JobCardDataProps, index: number | null) => {
    const [ loaded, setLoaded ] = useState<boolean>(false);
    const [ showCard, setShowCard ] = useState<boolean>(false);

    useEffect(() => {
        let timer: number | NodeJS.Timeout;

        if(index){
            timer = setTimeout(() => {
                setLoaded(true);

                const nestedTimer: number | NodeJS.Timeout = setTimeout(() => {
                    setShowCard(true)
                  }, 100);
                  return () => clearTimeout(nestedTimer);
            }, 100 * index);
        }

        return () => clearTimeout(timer);
    }, [])

    return {
        loaded, showCard
    }
}
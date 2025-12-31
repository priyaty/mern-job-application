import { useEffect } from 'react';

const useOutsideClick = (ref: React.RefObject<HTMLElement>, handler: () => void, arg?: boolean) => {
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (ref.current && !ref.current.contains(event.target)) {
        handler(); // Close the dropdown if clicking outside
      }
    };

    if (arg) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [arg]);
};

export default useOutsideClick;

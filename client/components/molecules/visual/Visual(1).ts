import { useState } from "react";

export const useVisual = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false); // Handle error scenario if needed
  };

  return {
    isLoading,
    handleLoadComplete,
    handleError
  };
};

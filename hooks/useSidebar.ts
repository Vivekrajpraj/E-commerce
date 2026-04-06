import { useState } from 'react';

export const useSidebar = () => {
  const [isVisible, setIsVisible] = useState(false);

  const openSidebar = () => setIsVisible(true);
  const closeSidebar = () => setIsVisible(false);
  const toggleSidebar = () => setIsVisible(prev => !prev);

  return {
    isVisible,
    openSidebar,
    closeSidebar,
    toggleSidebar,
  };
};
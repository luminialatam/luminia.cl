import React, { createContext, useContext } from 'react';

interface ScrollContextType {
  scrollY: number;
}

const ScrollContext = createContext<ScrollContextType>({ scrollY: 0 });

export const useScroll = () => useContext(ScrollContext);

export default ScrollContext;

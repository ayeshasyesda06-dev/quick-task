import React from 'react';
import BottomNav from './BottomNav';

const ScreenContainer = ({ children }) => {
  return (
    <div className="app-frame">
      <div className="screen-layout">
        {children}
      </div>
      <BottomNav />
    </div>
  );
};

export default ScreenContainer;

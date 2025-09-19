// const Header = () => {
//     return <header>Header content</header>;
//   };
  
//   export default Header;

// /src/components/common/Header.jsx
import React from 'react';
import '../../styles/Header.css';

const Header = ({ title }) => {
  return (
    <header className="dashboard-header">
      <h1>{title}</h1>
    </header>
  );
};

export default Header;

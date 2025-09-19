// /src/components/common/Sidebar.jsx
import React from 'react';
import '../../styles/Sidebar.css';

const Sidebar = ({ name, role, tabs, onTabSelect, activeTab }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <img
          src={`https://api.dicebear.com/7.x/identicon/svg?seed=${name}`}
          alt="profile"
          className="sidebar-avatar"
        />
        <h3>{name}</h3>
        <p className="sidebar-role">{role}</p>
      </div>

      <nav className="sidebar-nav">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`sidebar-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => onTabSelect(tab)}
          >
            {tab.replace(/([A-Z])/g, ' $1').trim()}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

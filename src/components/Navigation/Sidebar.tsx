import React from 'react';

const Sidebar: React.FC = () => {
    return (
        <div className="sidebar">
            <h2>Trading App</h2>
            <ul>
                <li>Dashboard</li>
                <li>Trade Simulator</li>
                <li>Market Data</li>
                <li>Settings</li>
            </ul>
        </div>
    );
};

export default Sidebar;
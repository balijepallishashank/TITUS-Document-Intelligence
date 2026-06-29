import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { 
  LayoutDashboard, 
  FileUp, 
  ListTodo, 
  Settings, 
  Box,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react';
import styles from './Sidebar.module.css';

export interface SidebarProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, onToggleCollapse }) => {
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} />, to: '/' },
    { label: 'Document Converter', icon: <FileUp size={20} />, to: '/upload' },
    { label: 'Documents', icon: <ListTodo size={20} />, to: '/documents' },
  ];

  const settingsItem = { label: 'Settings', icon: <Settings size={20} />, to: '/settings' };

  return (
    <aside className={clsx(styles.sidebar, collapsed && styles.collapsed)}>
      <div className={styles.logoContainer}>
        <div className={styles.logoWrapper}>
          <Box size={28} color="var(--primary)" />
          {!collapsed && (
            <div className={styles.logoText}>
              TITUS Solutions
            </div>
          )}
        </div>
      </div>

      <div className={styles.navScrollArea}>
        <nav className={styles.navGroup}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}
            >
              {item.icon}
              {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
            </NavLink>
          ))}
          
          <div className={styles.divider} />
          
          <NavLink
            to={settingsItem.to}
            className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}
          >
            {settingsItem.icon}
            {!collapsed && <span className={styles.navLabel}>{settingsItem.label}</span>}
          </NavLink>
        </nav>
      </div>

      <div className={styles.footer}>
        <button 
          className={styles.collapseBtn} 
          onClick={onToggleCollapse}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          <span>Collapse Sidebar</span>
        </button>

        <button 
          className={styles.collapseBtn} 
          onClick={() => navigate('/login')}
          title="Logout"
          style={{ color: 'var(--danger)' }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

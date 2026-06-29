import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Shield,
  LayoutDashboard, 
  Users, 
  ListTodo, 
  Tags,
  BarChart3,
  ScrollText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react';
import clsx from 'clsx';
import styles from './AdminSidebar.module.css';

interface AdminSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ collapsed, onToggleCollapse }) => {
  const navigate = useNavigate();

  const mainNavItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} />, to: '/admin/dashboard' },
    { label: 'Users', icon: <Users size={20} />, to: '/admin/users' },
    { label: 'Documents', icon: <ListTodo size={20} />, to: '/admin/documents' },
    { label: 'Document Categories', icon: <Tags size={20} />, to: '/admin/categories' },
    { label: 'Reports', icon: <BarChart3 size={20} />, to: '/admin/reports' },
    { label: 'Audit Logs', icon: <ScrollText size={20} />, to: '/admin/logs' },
  ];

  const settingsItem = { label: 'System Settings', icon: <Settings size={20} />, to: '/admin/settings' };

  return (
    <aside className={clsx(styles.sidebar, collapsed && styles.collapsed)}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <Shield size={20} />
        </div>
        {!collapsed && <span className={styles.brandName}>TITUS Admin</span>}
      </div>

      <nav className={styles.nav}>
        {mainNavItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}
            title={collapsed ? item.label : undefined}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
          </NavLink>
        ))}
        
        <div className={styles.divider} />

        <NavLink
          key={settingsItem.label}
          to={settingsItem.to}
          className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}
          title={collapsed ? settingsItem.label : undefined}
        >
          <span className={styles.navIcon}>{settingsItem.icon}</span>
          {!collapsed && <span className={styles.navLabel}>{settingsItem.label}</span>}
        </NavLink>
      </nav>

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

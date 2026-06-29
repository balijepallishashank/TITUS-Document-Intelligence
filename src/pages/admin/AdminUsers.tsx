import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  UserPlus, 
  Edit2,
  Eye,
  UserX,
  Trash2
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { UserFormModal, UserFormValues } from '../../components/ui/UserFormModal';
import { EmptyState } from '../../components/ui/EmptyState';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { triggerToast } from '../../components/ui/ToastContainer';
import styles from './AdminUsers.module.css';

interface UserItem {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
}

const INITIAL_USERS: UserItem[] = [
  { id: 1, name: 'Alice Admin', email: 'alice@titus.com', role: 'Administrator', status: 'Active', lastLogin: '10 mins ago' },
  { id: 2, name: 'John Doe', email: 'john@titus.com', role: 'Operator', status: 'Active', lastLogin: '2 hours ago' },
  { id: 3, name: 'Sarah Smith', email: 'sarah@titus.com', role: 'Reviewer', status: 'Inactive', lastLogin: '5 days ago' },
  { id: 4, name: 'Michael Chen', email: 'michael@titus.com', role: 'Operator', status: 'Active', lastLogin: '1 day ago' },
  { id: 5, name: 'Emma Wilson', email: 'emma@titus.com', role: 'Viewer', status: 'Active', lastLogin: '3 hours ago' },
];

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<UserItem[]>(INITIAL_USERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<UserItem | null>(null);

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setUsers(prev => prev.filter(u => u.id !== deleteTarget.id));
    triggerToast('success', 'User Deleted', `User "${deleteTarget.name}" has been disabled and removed.`);
    setDeleteTarget(null);
  };

  const handleAddUser = (values: UserFormValues) => {
    const newUser: UserItem = {
      id: Math.random(),
      name: values.name,
      email: values.email,
      role: values.role,
      status: 'Active',
      lastLogin: 'Never',
    };

    setUsers(prev => [newUser, ...prev]);
    triggerToast('success', 'User Invited', `Invitation sent to "${values.name}" (${values.email}).`);
    setIsModalOpen(false);
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      <UserFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddUser}
      />

      {/* Delete User Dialog */}
      <ConfirmationDialog 
        isOpen={deleteTarget !== null}
        title="Delete User Account"
        description={deleteTarget ? `Are you sure you want to delete user "${deleteTarget.name}"? They will lose all console permissions immediately.` : ''}
        confirmText="Remove User"
        cancelText="Cancel"
        variant="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>User Management</h1>
          <p className={styles.subtitle}>Manage platform access and user roles.</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <UserPlus size={16} style={{ marginRight: '8px' }} />
          Add User
        </Button>
      </div>

      <Card className={styles.card}>
        {users.length > 0 && (
          <div className={styles.toolbar}>
            <div className={styles.searchContainer}>
              <Search className={styles.searchIcon} size={18} />
              <input 
                type="text" 
                placeholder="Search users by name or email..." 
                className={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="secondary" onClick={() => triggerToast('info', 'Filters Enabled', 'Advanced filtering options opened.')}>
              <Filter size={16} style={{ marginRight: '8px' }} />
              Filter
            </Button>
          </div>
        )}

        {users.length === 0 ? (
          <div style={{ padding: 'var(--space-48)', display: 'flex', justifyContent: 'center' }}>
            <EmptyState 
              title="No users found" 
              description="Register new system operators or administrators to authorize workspace access."
              actionText="Add First User"
              onAction={() => setIsModalOpen(true)}
            />
          </div>
        ) : filteredUsers.length === 0 ? (
          <div style={{ padding: 'var(--space-48)', display: 'flex', justifyContent: 'center' }}>
            <EmptyState 
              title="No matches found" 
              description={`No account matched search term "${searchTerm}".`}
              actionText="Reset Search"
              onAction={() => setSearchTerm('')}
            />
          </div>
        ) : (
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Last Login</th>
                  <th className={styles.actionsColumn}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className={styles.userName}>{user.name}</div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <Badge variant="gray">
                        {user.role}
                      </Badge>
                    </td>
                    <td>
                      <Badge variant={user.status === 'Active' ? 'green' : 'gray'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className={styles.textMuted}>{user.lastLogin}</td>
                    <td>
                      <div className={styles.actions}>
                        <button className={styles.actionBtn} title="View" onClick={() => triggerToast('info', 'User Detail', `Viewing permissions profile for ${user.name}`)}><Eye size={16} /></button>
                        <button className={styles.actionBtn} title="Edit" onClick={() => triggerToast('info', 'Edit Settings', `Editing profile configurations for ${user.name}`)}><Edit2 size={16} /></button>
                        <button className={styles.actionBtn} title="Disable" onClick={() => {
                          setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u));
                          triggerToast('warning', 'User State Modified', `Security access status toggled for ${user.name}`);
                        }}><UserX size={16} /></button>
                        <button className={`${styles.actionBtn} ${styles.actionBtnDanger}`} title="Delete" onClick={() => setDeleteTarget(user)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

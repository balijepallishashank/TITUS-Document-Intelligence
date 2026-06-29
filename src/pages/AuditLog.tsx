import React from 'react';
import { Calendar, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import styles from './AuditLog.module.css';

interface LogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  ipAddress: string;
}

const mockLogs: LogEntry[] = [
  { id: '1', timestamp: '2024-05-20 10:24:32', user: 'Alice Admin', action: 'User Login', resource: 'System', ipAddress: '192.168.1.105' },
  { id: '2', timestamp: '2024-05-20 10:25:11', user: 'Alice Admin', action: 'Update Settings', resource: 'General Settings', ipAddress: '192.168.1.105' },
  { id: '3', timestamp: '2024-05-20 09:45:00', user: 'System', action: 'Document Completed', resource: 'DOC-8289', ipAddress: 'Internal' },
  { id: '4', timestamp: '2024-05-20 09:12:44', user: 'Operator 1', action: 'Upload Document', resource: 'Math_Grade10_01.pdf', ipAddress: '10.0.0.42' },
  { id: '5', timestamp: '2024-05-19 16:30:21', user: 'Operator 2', action: 'Review Completed', resource: 'DOC-8285', ipAddress: '10.0.0.55' },
];

import { EmptyState } from '../components/ui/EmptyState';
import { History } from 'lucide-react';

// ... (keep interface and mockLogs) ...

export const AuditLog: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Activity History</h1>
          <p className={styles.pageSubtitle}>Track all user actions and system events for compliance and security.</p>
        </div>
        <Button variant="secondary" icon={<Download size={16} />}>Export Log</Button>
      </div>

      <div className={styles.filterToolbar}>
        <div className={styles.searchBox}>
          <Input placeholder="Search logs..." />
        </div>
        <div className={styles.filtersGroup}>
          <select className={styles.selectInput} defaultValue="">
            <option value="" disabled>Action Type</option>
            <option value="all">All Actions</option>
            <option value="login">Login Events</option>
            <option value="job">Document Events</option>
            <option value="system">System Changes</option>
          </select>
          <select className={styles.selectInput} defaultValue="">
            <option value="" disabled>User</option>
            <option value="all">All Users</option>
            <option value="alice">Alice Admin</option>
            <option value="op1">Operator 1</option>
            <option value="system">System</option>
          </select>
          <Button variant="secondary" icon={<Calendar size={16} />}>Date Range</Button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        {mockLogs.length === 0 ? (
          <EmptyState 
            icon={<History size={48} />}
            title="No Activity"
            description="No activity history matches your current filters."
          />
        ) : (
          <>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>Timestamp</th>
                    <th className={styles.th}>User</th>
                    <th className={styles.th}>Action</th>
                    <th className={styles.th}>Resource</th>
                    <th className={styles.th}>IP Address</th>
                  </tr>
                </thead>
                <tbody>
                  {mockLogs.map(log => (
                    <tr key={log.id} className={styles.tr}>
                      <td className={styles.td} style={{ whiteSpace: 'nowrap', color: 'var(--text-secondary)' }}>{log.timestamp}</td>
                      <td className={styles.td} style={{ fontWeight: 500 }}>{log.user}</td>
                      <td className={styles.td}>
                        <span className={styles.actionBadge}>{log.action}</span>
                      </td>
                      <td className={styles.td} style={{ fontFamily: 'monospace' }}>{log.resource}</td>
                      <td className={styles.td} style={{ color: 'var(--text-muted)' }}>{log.ipAddress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.pagination}>
              <div className={styles.pageInfo}>Showing 1 to 5 of 10,245 entries</div>
              <div className={styles.pageControls}>
                <Button variant="secondary" size="sm" disabled>Previous</Button>
                <Button variant="secondary" size="sm">Next</Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

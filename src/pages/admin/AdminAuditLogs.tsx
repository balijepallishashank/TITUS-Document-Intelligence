import React from 'react';
import { 
  Search, 
  Filter, 
  Clock,
  Download,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import styles from './AdminAuditLogs.module.css';
import { ADMIN_AUDIT_LOGS_MOCK_LOGS } from '../../mock';
import type { AuditLogEntry } from '../../types';

export const AdminAuditLogs: React.FC = () => {
  const renderStatusBadge = (status: string) => {
    let icon = <CheckCircle2 size={12} style={{ marginRight: '6px' }} />;
    let variant: 'green' | 'amber' | 'red' | 'blue' | 'gray' = 'green';
    
    if (status === 'Warning') {
      icon = <AlertTriangle size={12} style={{ marginRight: '6px' }} />;
      variant = 'amber';
    } else if (status === 'Failed') {
      icon = <XCircle size={12} style={{ marginRight: '6px' }} />;
      variant = 'red';
    } else if (status === 'Info') {
      icon = <Info size={12} style={{ marginRight: '6px' }} />;
      variant = 'blue';
    }

    return (
      <Badge variant={variant} style={{ display: 'inline-flex', alignItems: 'center' }}>
        {icon}
        {status}
      </Badge>
    );
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Audit Logs</h1>
          <p className={styles.subtitle}>Track system events, user actions, and document processing history.</p>
        </div>
        <Button variant="secondary">
          <Download size={16} style={{ marginRight: '8px' }} />
          Export Logs
        </Button>
      </div>

      <Card className={styles.card}>
        <div className={styles.toolbar}>
          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} size={18} />
            <input 
              type="text" 
              placeholder="Search logs by user, action or document..." 
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filterGroup}>
            <select className={styles.selectInput}>
              <option value="">All Actions</option>
              <option value="Document Uploaded">Document Uploaded</option>
              <option value="Document Converted">Document Converted</option>
              <option value="User Created">User Created</option>
              <option value="System Backup">System Backup</option>
            </select>
            <Button variant="secondary">
              <Filter size={16} style={{ marginRight: '8px' }} />
              Filters
            </Button>
          </div>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>User</th>
                <th>Action</th>
                <th>Document</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_AUDIT_LOGS_MOCK_LOGS.map((log: AuditLogEntry) => (
                <tr key={log.id}>
                  <td>
                    <div className={styles.timeWrapper}>
                      <Clock size={14} className={styles.textMuted} />
                      <span className={styles.textMuted}>{log.date}</span>
                    </div>
                  </td>
                  <td>
                    <span className={styles.userName}>{log.user}</span>
                  </td>
                  <td>{log.action}</td>
                  <td className={styles.textMuted}>{log.document}</td>
                  <td>
                    {renderStatusBadge(log.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

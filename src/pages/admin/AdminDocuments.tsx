import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download,
  Trash2,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { triggerToast } from '../../components/ui/ToastContainer';
import styles from './AdminDocuments.module.css';
import { ADMIN_DOCUMENTS_INITIAL_DOCUMENTS } from '../../mock';
import type { AdminDocItem } from '../../types';

export const AdminDocuments: React.FC = () => {
  const [docs, setDocs] = useState<AdminDocItem[]>(ADMIN_DOCUMENTS_INITIAL_DOCUMENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminDocItem | null>(null);

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Question Paper': return <span style={{ marginRight: '8px', fontSize: '16px' }}>📘</span>;
      case 'Assignment': return <span style={{ marginRight: '8px', fontSize: '16px' }}>📙</span>;
      case 'Lecture Notes': return <span style={{ marginRight: '8px', fontSize: '16px' }}>📗</span>;
      case 'Research Paper': return <span style={{ marginRight: '8px', fontSize: '16px' }}>📕</span>;
      case 'Lab Manual': return <span style={{ marginRight: '8px', fontSize: '16px' }}>🔬</span>;
      case 'Worksheet': return <span style={{ marginRight: '8px', fontSize: '16px' }}>📝</span>;
      default: return <span style={{ marginRight: '8px', fontSize: '16px' }}>📄</span>;
    }
  };

  const getBadgeVariant = (status: string) => {
    switch(status) {
      case 'Completed': return 'green';
      case 'Processing': return 'blue';
      case 'Review Needed': return 'amber';
      case 'Failed': return 'red';
      default: return 'gray';
    }
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setDocs(prev => prev.filter(d => d.id !== deleteTarget.id));
    triggerToast('success', 'Document Purged', `"${deleteTarget.name}" deleted from system archives.`);
    setDeleteTarget(null);
  };

  const handleDownload = (doc: AdminDocItem) => {
    triggerToast('info', 'Download Started', `Archiving "${doc.name}" download.`);
    setTimeout(() => {
      triggerToast('success', 'Download Complete', `Successfully archived download file.`);
    }, 1200);
  };

  const filteredDocs: AdminDocItem[] = docs.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      {/* Delete Confirmation */}
      <ConfirmationDialog 
        isOpen={deleteTarget !== null}
        title="Purge Document Archive"
        description={deleteTarget ? `Are you sure you want to delete "${deleteTarget.name}"? This will delete all OCR extractions and Word models for all portal operators.` : ''}
        confirmText="Purge Document"
        cancelText="Cancel"
        variant="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Document Management</h1>
          <p className={styles.subtitle}>View and manage all documents across the platform.</p>
        </div>
      </div>

      <Card className={styles.card}>
        {docs.length > 0 && (
          <div className={styles.toolbar}>
            <div className={styles.searchContainer}>
              <Search className={styles.searchIcon} size={18} />
              <input 
                type="text" 
                placeholder="Search documents by name or owner..." 
                className={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className={styles.filterGroup}>
              <select className={styles.selectInput} defaultValue="">
                <option value="">All Categories</option>
                <option value="Question Paper">Question Paper</option>
                <option value="Assignment">Assignment</option>
                <option value="Lecture Notes">Lecture Notes</option>
              </select>
              <select className={styles.selectInput} defaultValue="">
                <option value="">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="Processing">Processing</option>
                <option value="Failed">Failed</option>
                <option value="Review Needed">Review Needed</option>
              </select>
              <Button variant="secondary" onClick={() => triggerToast('info', 'Filters opened', 'Advanced indexing filters enabled')}>
                <Filter size={16} style={{ marginRight: '8px' }} />
                More Filters
              </Button>
            </div>
          </div>
        )}

        {docs.length === 0 ? (
          <div style={{ padding: 'var(--space-48)', display: 'flex', justifyContent: 'center' }}>
            <EmptyState 
              title="Archive is empty" 
              description="No documents exist in the platform storage cluster."
            />
          </div>
        ) : filteredDocs.length === 0 ? (
          <div style={{ padding: 'var(--space-48)', display: 'flex', justifyContent: 'center' }}>
            <EmptyState 
              title="No documents matched" 
              description={`Zero results found for filter query "${searchTerm}".`}
              actionText="Reset Search"
              onAction={() => setSearchTerm('')}
            />
          </div>
        ) : (
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Document Name</th>
                  <th>Category</th>
                  <th>Upload Date</th>
                  <th>Status</th>
                  <th>Owner</th>
                  <th className={styles.actionsColumn}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map(doc => (
                  <tr key={doc.id}>
                    <td>
                      <div className={styles.docNameWrapper}>
                        {getCategoryIcon(doc.category)}
                        <span className={styles.docName}>{doc.name}</span>
                      </div>
                    </td>
                    <td>{doc.category}</td>
                    <td className={styles.textMuted}>{doc.date}</td>
                    <td>
                      <Badge variant={getBadgeVariant(doc.status)}>
                        {doc.status}
                      </Badge>
                    </td>
                    <td>{doc.owner}</td>
                    <td>
                      <div className={styles.actions}>
                        <button className={styles.actionBtn} title="Open" onClick={() => triggerToast('info', 'Viewing File', `Loading ${doc.name} extraction review.`)}><ExternalLink size={16} /></button>
                        <button className={styles.actionBtn} title="Download" onClick={() => handleDownload(doc)}><Download size={16} /></button>
                        {doc.status === 'Failed' && (
                          <button className={styles.actionBtn} title="Retry" onClick={() => triggerToast('success', 'OCR Retry Queued', `Scan re-queued for ${doc.name}`)}><RefreshCw size={16} /></button>
                        )}
                        <button className={`${styles.actionBtn} ${styles.actionBtnDanger}`} title="Delete" onClick={() => setDeleteTarget(doc)}><Trash2 size={16} /></button>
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

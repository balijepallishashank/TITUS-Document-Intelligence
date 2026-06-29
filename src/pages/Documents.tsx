import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Download, Trash2, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';
import { ConfirmationDialog } from '../components/ui/ConfirmationDialog';
import { triggerToast } from '../components/ui/ToastContainer';

interface DocumentItem {
  id: number;
  name: string;
  subject: string;
  date: string;
  status: string;
}

const INITIAL_DOCUMENTS: DocumentItem[] = [
  { id: 1, name: 'Biology Midterm.pdf', subject: 'Science', date: 'Oct 24, 2023', status: 'Review Pending' },
  { id: 2, name: 'Math Assignment 4.jpg', subject: 'Mathematics', date: 'Oct 23, 2023', status: 'Completed' },
  { id: 3, name: 'History Essay.png', subject: 'History', date: 'Oct 20, 2023', status: 'Completed' },
];

export const Documents: React.FC = () => {
  const navigate = useNavigate();
  const [docs, setDocs] = useState<DocumentItem[]>(INITIAL_DOCUMENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<DocumentItem | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="green">Completed</Badge>;
      case 'Review Pending':
        return <Badge variant="amber">Review Pending</Badge>;
      default:
        return <Badge variant="gray">{status}</Badge>;
    }
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setDocs(prev => prev.filter(d => d.id !== deleteTarget.id));
    triggerToast('success', 'Document Deleted', `"${deleteTarget.name}" has been deleted successfully.`);
    setDeleteTarget(null);
  };

  const handleDownload = (doc: DocumentItem) => {
    triggerToast('info', 'Download Started', `Downloading "${doc.name}"...`);
    setTimeout(() => {
      triggerToast('success', 'Download Completed', `"${doc.name}" downloaded successfully.`);
    }, 1500);
  };

  const filteredDocs = docs.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: 'var(--space-48)' }}>
      
      {/* Delete Confirmation Modal */}
      <ConfirmationDialog 
        isOpen={deleteTarget !== null}
        title="Delete Document"
        description={deleteTarget ? `Are you sure you want to permanently delete "${deleteTarget.name}"? This action cannot be undone.` : ''}
        confirmText="Permanently Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-32)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-h2)', margin: 0, fontWeight: 700 }}>Documents</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-8)' }}>Manage and review all your processed documents.</p>
        </div>
        
        {docs.length > 0 && (
          <div style={{ position: 'relative', width: '300px' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search documents..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 16px 10px 40px',
                borderRadius: 'var(--radius-input)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-app)',
                fontSize: 'var(--text-body)',
                color: 'var(--text-primary)'
              }}
            />
          </div>
        )}
      </div>

      {docs.length === 0 ? (
        <Card style={{ padding: 'var(--space-48)', display: 'flex', justifyContent: 'center' }}>
          <EmptyState 
            title="No documents yet" 
            description="Upload scanned tests or worksheets to process OCR extractions."
            actionText="Upload Document"
            onAction={() => navigate('/upload')}
          />
        </Card>
      ) : filteredDocs.length === 0 ? (
        <Card style={{ padding: 'var(--space-48)', display: 'flex', justifyContent: 'center' }}>
          <EmptyState 
            title="No search results" 
            description={`No document matched search query "${searchTerm}".`}
            actionText="Clear Filter"
            onAction={() => setSearchTerm('')}
          />
        </Card>
      ) : (
        <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-card)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', backgroundColor: 'var(--bg-app)' }}>
                <th style={{ padding: 'var(--space-16) var(--space-24)', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '13px' }}>Document Name</th>
                <th style={{ padding: 'var(--space-16) var(--space-24)', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '13px' }}>Subject</th>
                <th style={{ padding: 'var(--space-16) var(--space-24)', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '13px' }}>Upload Date</th>
                <th style={{ padding: 'var(--space-16) var(--space-24)', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '13px' }}>Status</th>
                <th style={{ padding: 'var(--space-16) var(--space-24)', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '13px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((doc) => (
                <tr key={doc.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: 'var(--space-16) var(--space-24)', fontWeight: 500, color: 'var(--text-primary)' }}>{doc.name}</td>
                  <td style={{ padding: 'var(--space-16) var(--space-24)', color: 'var(--text-secondary)' }}>{doc.subject}</td>
                  <td style={{ padding: 'var(--space-16) var(--space-24)', color: 'var(--text-secondary)' }}>{doc.date}</td>
                  <td style={{ padding: 'var(--space-16) var(--space-24)' }}>
                    {getStatusBadge(doc.status)}
                  </td>
                  <td style={{ padding: 'var(--space-16) var(--space-24)' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-8)', justifyContent: 'flex-end' }}>
                      <Button variant="ghost" size="sm" icon={<ExternalLink size={16} />} onClick={() => triggerToast('info', 'Opening Document', `Opening "${doc.name}" preview.`)}>Open</Button>
                      {doc.status === 'Completed' && (
                        <Button variant="ghost" size="sm" icon={<Download size={16} />} onClick={() => handleDownload(doc)}>Download</Button>
                      )}
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        icon={<Trash2 size={16} color="var(--danger)" />} 
                        style={{ color: 'var(--danger)' }}
                        onClick={() => setDeleteTarget(doc)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Simple inline mock Card to prevent imports overhead
const Card: React.FC<{ style?: React.CSSProperties, children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-card)', border: '1px solid var(--border)', ...style }}>
    {children}
  </div>
);

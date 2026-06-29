import React from 'react';
import clsx from 'clsx';
import { 
  FileText, Loader2, Clock, CheckCircle2, 
  PlayCircle, Download, FileWarning, 
  HelpCircle, BookOpen, Phone, Info, ChevronRight
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import styles from './Dashboard.module.css';

// --- MOCK DATA ---
const SUMMARY_METRICS = {
  today: 12,
  processing: 2,
  pendingReview: 4,
  completed: 89
};

const UNFINISHED_WORK = [
  {
    id: 'doc-101',
    name: 'Biology Midterm.pdf',
    status: 'pending_review',
    step: 'Review Document',
    lastModified: '10 minutes ago'
  }
];

const RECENT_DOCUMENTS = [
  { id: '1', name: 'Physics Final.pdf', subject: 'Physics', pages: 12, date: 'Today, 09:30 AM', status: 'completed' },
  { id: '2', name: 'Chemistry Assignment.jpg', subject: 'Chemistry', pages: 2, date: 'Today, 08:15 AM', status: 'processing' },
  { id: '3', name: 'History Essay.png', subject: 'History', pages: 4, date: 'Yesterday', status: 'pending_review' },
  { id: '4', name: 'Math Quiz.pdf', subject: 'Mathematics', pages: 3, date: 'Oct 23, 2023', status: 'failed' },
  { id: '5', name: 'Geography Map Notes.pdf', subject: 'Geography', pages: 1, date: 'Oct 22, 2023', status: 'completed' },
];

const RECENT_ACTIVITY = [
  { time: '10:38 AM', text: 'Word Document Generated for Physics Final' },
  { time: '10:35 AM', text: 'Review Saved for Physics Final' },
  { time: '10:33 AM', text: 'Reading Completed for Physics Final' },
  { time: '10:30 AM', text: 'Uploaded Physics Final.pdf' },
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'completed': return <Badge variant="green">Completed</Badge>;
      case 'processing': return <Badge variant="blue">Processing</Badge>;
      case 'pending_review': return <Badge variant="amber">Review Pending</Badge>;
      case 'failed': return <Badge variant="red">Failed</Badge>;
      default: return null;
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'completed': return <CheckCircle2 size={24} />;
      case 'processing': return <Loader2 size={24} className="animate-spin" />;
      case 'pending_review': return <Clock size={24} />;
      case 'failed': return <FileWarning size={24} />;
      default: return <FileText size={24} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'var(--success)';
      case 'processing': return 'var(--primary)';
      case 'pending_review': return 'var(--warning)';
      case 'failed': return 'var(--danger)';
      default: return 'var(--text-secondary)';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch(status) {
      case 'completed': return 'var(--bg-success)';
      case 'processing': return 'var(--bg-info)';
      case 'pending_review': return 'var(--bg-warning)';
      case 'failed': return 'var(--bg-danger)';
      default: return 'var(--bg-card)';
    }
  };

  const renderContextAction = (doc: any) => {
    switch(doc.status) {
      case 'completed': 
        return <Button variant="secondary" size="sm" icon={<Download size={14} />} onClick={(e) => { e.stopPropagation(); /* handle DL */ }}>Download</Button>;
      case 'processing': 
        return <Button variant="ghost" size="sm" disabled>Processing...</Button>;
      case 'pending_review': 
        return <Button variant="primary" size="sm" icon={<PlayCircle size={14} />} onClick={(e) => { e.stopPropagation(); navigate('/review'); }}>Continue Review</Button>;
      case 'failed': 
        return <Button variant="secondary" size="sm" onClick={(e) => { e.stopPropagation(); navigate('/upload'); }}>Retry</Button>;
      default: 
        return <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); }}>Open</Button>;
    }
  };

  if (isLoading) {
    return (
      <div className={clsx("animate-fade-in", styles.container)}>
        <div className={styles.header}>
          <Skeleton variant="text" width="200px" height="32px" style={{ marginBottom: '8px' }} />
          <Skeleton variant="text" width="350px" height="18px" />
        </div>

        <div className={styles.summaryGrid} style={{ marginBottom: 'var(--space-32)' }}>
          {[1, 2, 3, 4].map(i => (
            <Card key={i} style={{ padding: 'var(--space-16)' }}>
              <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Skeleton variant="text" width="100px" height="14px" />
                <Skeleton variant="circular" width="28px" height="28px" />
              </div>
              <Skeleton variant="text" width="60px" height="32px" />
            </Card>
          ))}
        </div>

        <div style={{ marginBottom: 'var(--space-48)' }}>
          <Skeleton variant="text" width="180px" height="24px" style={{ marginBottom: '16px' }} />
          <Card style={{ padding: 'var(--space-24)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <Skeleton variant="text" width="240px" height="20px" style={{ marginBottom: '8px' }} />
                <Skeleton variant="text" width="180px" height="14px" />
              </div>
              <Skeleton variant="rectangular" width="140px" height="40px" />
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx("animate-fade-in", styles.container)}>
      
      {/* 1. Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>
          Welcome back! Manage your document conversion work from here.
        </p>
      </div>

      {/* 2. Summary Cards */}
      <div className={styles.summaryGrid}>
        <Card style={{ padding: 'var(--space-16)' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={16} /> Documents Today
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-primary)' }}>{SUMMARY_METRICS.today}</div>
        </Card>
        <Card style={{ padding: 'var(--space-16)' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Loader2 size={16} /> Processing
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--primary)' }}>{SUMMARY_METRICS.processing}</div>
        </Card>
        <Card style={{ padding: 'var(--space-16)' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={16} /> Pending Review
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--warning)' }}>{SUMMARY_METRICS.pendingReview}</div>
        </Card>
        <Card style={{ padding: 'var(--space-16)' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={16} /> Completed
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--success)' }}>{SUMMARY_METRICS.completed}</div>
        </Card>
      </div>

      {/* 3. Continue Working (Conditional) */}
      {UNFINISHED_WORK.length > 0 && (
        <div style={{ marginBottom: 'var(--space-32)' }}>
          <h3 className={styles.sectionTitle}>Continue Working</h3>
          {UNFINISHED_WORK.map(work => (
            <div 
              key={work.id} 
              className={styles.documentCard}
              onClick={() => navigate('/review')}
              style={{ 
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                padding: 'var(--space-16)', backgroundColor: 'var(--bg-card)', 
                borderRadius: 'var(--radius-card)', border: '1px solid var(--border)',
                borderLeft: '4px solid var(--primary)',
                cursor: 'pointer', transition: 'all 0.2s ease',
                marginBottom: 'var(--space-24)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
                <div style={{ padding: 'var(--space-12)', backgroundColor: 'var(--bg-info)', color: 'var(--primary)', borderRadius: 'var(--radius-button)' }}>
                  <FileText size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>{work.name}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Current Step: <strong>{work.step}</strong> • Last Edited: {work.lastModified}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                <Badge variant="amber">Review Pending</Badge>
                <Button 
                  variant="primary" 
                  onClick={(e) => { e.stopPropagation(); navigate('/review'); }} 
                  icon={<PlayCircle size={14} />}
                  style={{ height: '40px', width: '160px', justifyContent: 'center' }}
                >
                  Continue Review
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.mainGrid}>
        
        {/* 4. Recent Documents */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
            <h3 className={styles.sectionTitle} style={{ margin: 0 }}>Recent Documents</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/documents')}>View All</Button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
            {RECENT_DOCUMENTS.map(doc => (
              <div 
                key={doc.id} 
                onClick={() => navigate('/documents')}
                style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  padding: 'var(--space-16)', backgroundColor: 'var(--bg-card)', 
                  borderRadius: 'var(--radius-card)', border: '1px solid var(--border)',
                  cursor: 'pointer', transition: 'all 0.2s ease'
                }}
                className={styles.documentCard}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
                  <div style={{ padding: 'var(--space-12)', backgroundColor: getStatusBgColor(doc.status), color: getStatusColor(doc.status), borderRadius: 'var(--radius-button)' }}>
                    {getStatusIcon(doc.status)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>{doc.name}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {doc.subject} • {doc.pages} Pages • Uploaded {doc.date}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                  {getStatusBadge(doc.status)}
                  {renderContextAction(doc)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
          {/* 5. Recent Activity */}
          <Card style={{ padding: 'var(--space-24)' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: 'var(--space-16)', color: 'var(--text-secondary)' }}>Recent Activity</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {RECENT_ACTIVITY.map((activity, i) => (
                <div key={i} style={{ display: 'flex', gap: 'var(--space-12)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '16px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)', marginTop: '6px', flexShrink: 0 }} />
                    {i !== RECENT_ACTIVITY.length - 1 && (
                      <div style={{ width: '2px', flexGrow: 1, backgroundColor: 'var(--border)', marginTop: '4px', marginBottom: '4px' }} />
                    )}
                  </div>
                  <div style={{ paddingBottom: i !== RECENT_ACTIVITY.length - 1 ? '16px' : '0' }}>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>{activity.time}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: '1.4' }}>{activity.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 6. Help Section */}
          <Card style={{ padding: 'var(--space-24)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-16)', color: 'var(--text-secondary)', fontWeight: 600 }}>
              <HelpCircle size={18} /> Need Help?
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', margin: '0 -12px' }}>
              <a href="#" className={styles.helpRow}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <BookOpen size={16} color="var(--primary)" />
                  <span style={{ fontWeight: 500 }}>Documentation</span>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </a>
              <a href="#" className={styles.helpRow}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <HelpCircle size={16} color="var(--warning)" />
                  <span style={{ fontWeight: 500 }}>FAQ</span>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </a>
              <a href="#" className={styles.helpRow}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Phone size={16} color="var(--success)" />
                  <span style={{ fontWeight: 500 }}>Support</span>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </a>
              <a href="#" className={styles.helpRow}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Info size={16} color="var(--text-muted)" />
                  <span style={{ fontWeight: 500 }}>About Application</span>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </a>
            </div>
          </Card>
        </div>
      </div>

    </div>
  );
};

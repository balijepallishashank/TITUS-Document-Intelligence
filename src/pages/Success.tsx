import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  Download, 
  Sparkles, 
  FileText, 
  ChevronLeft, 
  Loader2, 
  Home,
  Check
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { triggerToast } from '../components/ui/ToastContainer';
import styles from './Success.module.css';

export const Success: React.FC = () => {
  const navigate = useNavigate();
  const [aiState, setAiState] = useState<'idle' | 'generating' | 'completed'>('idle');
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleGenerateAI = () => {
    setAiState('generating');
    triggerToast('info', 'AI Generation', 'Generating AI Answer Key...');
    setTimeout(() => {
      setAiState('completed');
      triggerToast('success', 'AI Completed', 'AI Answer Key generated successfully.');
    }, 2500);
  };

  const handleDownload = () => {
    setDownloadStatus('loading');
    triggerToast('info', 'Download Started', 'Downloading Biology Midterm.docx...');
    setTimeout(() => {
      setDownloadStatus('success');
      triggerToast('success', 'Download Complete', 'Document downloaded successfully.');
    }, 1500);
  };

  const handleDownloadWithAI = (includeAI: boolean) => {
    triggerToast('info', 'Download Started', `Downloading Word document ${includeAI ? 'with AI Answer Key' : ''}...`);
    setTimeout(() => {
      triggerToast('success', 'Download Complete', 'Document downloaded successfully.');
    }, 1500);
  };

  return (
    <div className={styles.container}>
      
      {/* 1. Success Header */}
      <div className={styles.header}>
        <CheckCircle2 size={64} className={styles.successIcon} />
        <h1 className={styles.title}>Conversion Complete!</h1>
        <p className={styles.description}>
          Your handwritten document has been successfully converted into a Microsoft Word document.
        </p>
      </div>

      {/* 2. Document Summary Card */}
      <Card className={styles.card}>
        <div className={styles.summaryHeader}>
          <div className={styles.summaryTitle}>
            <FileText size={18} color="var(--primary)" />
            <span>Biology Midterm.pdf</span>
          </div>
          <Badge variant="green">✓ Successfully Converted</Badge>
        </div>
        
        <div className={styles.twoColumnGrid}>
          <div className={styles.gridItem}>
            <span className={styles.gridKey}>Document Type</span>
            <span className={styles.gridVal}>Question Paper</span>
          </div>
          <div className={styles.gridItem}>
            <span className={styles.gridKey}>Pages</span>
            <span className={styles.gridVal}>10 Pages</span>
          </div>
          <div className={styles.gridItem}>
            <span className={styles.gridKey}>Output Format</span>
            <span className={styles.gridVal}>DOCX</span>
          </div>
          <div className={styles.gridItem}>
            <span className={styles.gridKey}>Completed</span>
            <span className={styles.gridVal}>Just Now</span>
          </div>
        </div>
      </Card>

      {/* 3. Download Card */}
      <Card className={`${styles.card} ${styles.centeredCard}`}>
        <div style={{ backgroundColor: 'var(--bg-info)', color: 'var(--primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-12)' }}>
          <FileText size={24} />
        </div>
        <h2 className={styles.downloadCardTitle}>Ready to Download</h2>
        <p className={styles.downloadCardDesc}>
          Your Word document has been generated successfully. You can download it now or generate an AI Answer Key.
        </p>
        
        {downloadStatus === 'idle' && (
          <Button 
            variant="primary" 
            size="lg" 
            icon={<Download size={18} />} 
            onClick={handleDownload}
            style={{ width: '240px', height: '48px' }}
          >
            Download Word Document
          </Button>
        )}
        {downloadStatus === 'loading' && (
          <Button 
            variant="primary" 
            size="lg" 
            disabled
            icon={<Loader2 size={18} className="animate-spin" />}
            style={{ width: '240px', height: '48px' }}
          >
            Downloading...
          </Button>
        )}
        {downloadStatus === 'success' && (
          <Button 
            variant="success" 
            size="lg" 
            icon={<Check size={18} />}
            onClick={() => setDownloadStatus('idle')}
            style={{ width: '240px', height: '48px' }}
          >
            Downloaded!
          </Button>
        )}
      </Card>

      {/* 4. AI Answer Generation Card */}
      {aiState === 'idle' && (
        <Card className={`${styles.card} ${styles.centeredCard}`} style={{ borderStyle: 'dashed' }}>
          <Sparkles size={36} color="var(--warning)" style={{ marginBottom: 'var(--space-12)' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>Generate AI Answer Key</h3>
          <p className={styles.downloadCardDesc} style={{ fontSize: '14px', marginBottom: 'var(--space-20)' }}>
            Generate answers for the extracted questions using AI. This will create an additional Answer Key section.
          </p>
          <Button 
            variant="secondary" 
            size="md" 
            icon={<Sparkles size={16} color="var(--warning)" />} 
            onClick={handleGenerateAI}
          >
            Generate AI Answer Key
          </Button>
        </Card>
      )}

      {aiState === 'generating' && (
        <Card className={`${styles.card} ${styles.centeredCard}`}>
          <Loader2 size={36} color="var(--primary)" className="animate-spin" style={{ marginBottom: 'var(--space-16)' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>Generating Answer Key...</h3>
          <p className={styles.downloadCardDesc} style={{ fontSize: '14px', marginBottom: 0 }}>
            Our AI is reading extracted questions and composing answers. This will only take a moment.
          </p>
        </Card>
      )}

      {aiState === 'completed' && (
        <Card className={styles.card}>
          <div className={styles.aiHeader}>
            <CheckCircle2 size={22} color="var(--success)" />
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>AI Answer Key Generated</h3>
          </div>
          
          <div style={{ padding: 'var(--space-16) var(--space-24)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-card)', border: '1px solid var(--border)', marginBottom: 'var(--space-24)', fontSize: '13px' }}>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Preview Answers:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div><strong>Q1:</strong> (b) Cellular respiration (94% confidence)</div>
              <div><strong>Q2:</strong> Photosynthesis converts light energy into chemical energy stored in glucose molecules.</div>
            </div>
          </div>

          <div className={styles.aiButtonsGrid}>
            <Button variant="secondary" icon={<Download size={16} />} onClick={() => handleDownloadWithAI(false)}>
              Download Question Paper
            </Button>
            <Button variant="primary" icon={<Download size={16} />} onClick={() => handleDownloadWithAI(true)}>
              Download Paper + Answer Key
            </Button>
          </div>
        </Card>
      )}

      {/* 5. Next Actions */}
      <div className={styles.nextActionsSection}>
        <h4 className={styles.nextActionsTitle}>What would you like to do next?</h4>
        <div className={styles.nextActionsButtons}>
          <Button variant="ghost" onClick={() => navigate('/upload')}>
            <ChevronLeft size={16} style={{ marginRight: '4px' }} />
            Upload Another Document
          </Button>
          <Button variant="ghost" onClick={() => navigate('/')}>
            <Home size={16} style={{ marginRight: '6px' }} />
            Go to Dashboard
          </Button>
          <Button variant="ghost" onClick={() => navigate('/documents')}>
            <FileText size={16} style={{ marginRight: '6px' }} />
            View Documents
          </Button>
        </div>
      </div>

    </div>
  );
};

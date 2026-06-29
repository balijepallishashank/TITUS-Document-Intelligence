import React, { useState, useEffect } from 'react';
import { ScanText, AlertCircle, RefreshCcw, CheckCircle2, ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Stepper } from '../components/ui/Stepper';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import styles from './Processing.module.css';

export const Processing: React.FC = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'processing' | 'failed' | 'completed'>('processing');
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Reading your document...');

  useEffect(() => {
    if (status !== 'processing') return;

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setStatus('completed');
          return 100;
        }
        
        if (p === 30) setLoadingText('Preparing editable text...');
        if (p === 60) setLoadingText('Analyzing handwriting...');
        if (p === 90) setLoadingText('Finalizing...');
        
        return p + 2;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [status]);

  const handleRetry = () => {
    setStatus('processing');
    setProgress(0);
    setLoadingText('Reading your document...');
  };

  const currentPage = Math.min(5, Math.max(1, Math.floor((progress / 100) * 5) + 1));
  const estimatedTime = Math.max(0, Math.floor((100 - progress) / 5)) + 's';

  return (
    <div className={clsx("animate-fade-in", styles.processingWrapper)}>
      <Stepper currentStep="processing" />

      <div className={styles.header}>
        <h1 className={styles.title}>Reading Document</h1>
      </div>

      <Card className={clsx(styles.card, status === 'failed' && styles.failedState, status === 'completed' && styles.completedState)}>
        <div className={styles.animationContainer}>
          {status === 'processing' && <div className={styles.scanLine} />}
          {status === 'processing' && <ScanText size={80} className={styles.iconPulse} />}
          {status === 'completed' && <CheckCircle2 size={80} className={styles.iconPulse} />}
          {status === 'failed' && <AlertCircle size={80} className={styles.iconPulse} />}
        </div>

        <h2 className={styles.statusText}>
          {status === 'processing' && loadingText}
          {status === 'completed' && 'Finished Reading Document'}
          {status === 'failed' && "We couldn't read the document."}
        </h2>
        
        <div className={styles.pageInfo}>
          {status === 'processing' ? `Page ${currentPage} of 5` : ''}
        </div>

        <div className={styles.progressSection}>
          <div className={styles.progressBarWrapper}>
            <div className={styles.progressBar} style={{ width: `${progress}%` }} />
          </div>
          <div className={styles.progressStats}>
            <span>{progress}% Complete</span>
            {status === 'processing' && <span>Est. Time: {estimatedTime}</span>}
          </div>
        </div>

        <div style={{ marginTop: 'var(--space-32)', display: 'flex', gap: 'var(--space-16)', justifyContent: 'center' }}>
          {status === 'failed' && (
            <Button variant="primary" size="lg" onClick={handleRetry}>
              <RefreshCcw size={16} /> Try Again
            </Button>
          )}
          {status === 'completed' && (
            <Button variant="primary" size="lg" onClick={() => navigate('/review')}>
              Review Text <ChevronRight size={16} />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

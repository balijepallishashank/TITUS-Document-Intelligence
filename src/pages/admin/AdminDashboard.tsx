import React from 'react';
import { 
  Users, 
  FileText, 
  Settings, 
  AlertCircle, 
  UserPlus,
  Shield,
  ArrowRight,
  Clock
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { Skeleton } from '../../components/ui/Skeleton';
import styles from './AdminDashboard.module.css';


import {
  ADMIN_DASHBOARD_SUMMARY_CARDS,
  ADMIN_DASHBOARD_QUICK_ACTIONS,
  ADMIN_DASHBOARD_RECENT_ACTIVITY,
  ADMIN_DASHBOARD_SUMMARY_CARD_ICONS,
  ADMIN_DASHBOARD_QUICK_ACTION_ICONS,
} from '../../mock';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'document': return <FileText size={14} />;
      case 'user': return <Users size={14} />;
      case 'system': return <Settings size={14} />;
      case 'admin': return <Shield size={14} />;
      case 'danger': return <AlertCircle size={14} />;
      default: return <Clock size={14} />;
    }
  };

  const getActivityColorClass = (type: string) => {
    switch (type) {
      case 'document': return styles.activityPrimary;
      case 'user': return styles.activitySuccess;
      case 'system': return styles.activityWarning;
      case 'admin': return styles.activityPurple;
      case 'danger': return styles.activityDanger;
      default: return styles.activityDefault;
    }
  };

  if (isLoading) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.header} style={{ marginBottom: '24px' }}>
          <div>
            <Skeleton variant="text" width="400px" height="20px" />
          </div>
          <div>
            <Skeleton variant="rectangular" width="120px" height="40px" />
          </div>
        </div>

        <div className={styles.summaryGrid} style={{ marginBottom: '32px' }}>
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className={styles.summaryCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <Skeleton variant="text" width="80px" height="14px" />
                <Skeleton variant="circular" width="32px" height="32px" />
              </div>
              <Skeleton variant="text" width="60px" height="32px" style={{ marginBottom: '8px' }} />
              <Skeleton variant="text" width="120px" height="12px" />
            </Card>
          ))}
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.leftCol}>
            <Card className={styles.card}>
              <Skeleton variant="text" width="150px" height="24px" style={{ marginBottom: '20px' }} />
              <div className={styles.quickActionsGrid}>
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={styles.quickActionCard} style={{ cursor: 'default' }}>
                    <div className={styles.qaHeader} style={{ marginBottom: '12px' }}>
                      <Skeleton variant="circular" width="36px" height="36px" />
                    </div>
                    <div className={styles.qaBody}>
                      <Skeleton variant="text" width="120px" height="16px" style={{ marginBottom: '8px' }} />
                      <Skeleton variant="text" width="100%" height="32px" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className={styles.rightCol}>
            <Card className={styles.card}>
              <Skeleton variant="text" width="150px" height="24px" style={{ marginBottom: '20px' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Skeleton variant="circular" width="28px" height="28px" />
                    <div style={{ flex: 1 }}>
                      <Skeleton variant="text" width="80%" height="14px" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.subtitle}>Welcome back, here's what's happening on your platform today.</h2>
        </div>
        <div className={styles.headerActions}>
          <Button variant="primary" onClick={() => navigate('/admin/users')}>
            <UserPlus size={16} />
            <span>Add User</span>
          </Button>
        </div>
      </div>

      <div className={styles.summaryGrid}>
        {ADMIN_DASHBOARD_SUMMARY_CARDS.map((card, idx) => (
          <Card key={idx} className={styles.summaryCard}>
            <div className={styles.cardHeaderRow}>
              <span className={styles.cardLabel}>{card.label}</span>
              <div className={styles.cardIconWrapper} style={{ backgroundColor: `${card.color}12`, color: card.color }}>
                {ADMIN_DASHBOARD_SUMMARY_CARD_ICONS[card.label]}
              </div>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardValue}>{card.value}</div>
              <div className={styles.cardSubtitle}>{card.subtitle}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.leftCol}>
          <Card className={styles.card}>
            <h3 className={styles.sectionTitle}>Quick Actions</h3>
            <div className={styles.quickActionsGrid}>
              {ADMIN_DASHBOARD_QUICK_ACTIONS.map((action, idx) => (
                <div key={idx} className={styles.quickActionCard} onClick={() => navigate(action.to)}>
                  <div className={styles.qaHeader}>
                    <div className={styles.qaIconWrapper}>
                      {ADMIN_DASHBOARD_QUICK_ACTION_ICONS[action.title]}
                    </div>
                    <ArrowRight className={styles.qaArrow} size={18} />
                  </div>
                  <div className={styles.qaBody}>
                    <h4 className={styles.qaTitle}>{action.title}</h4>
                    <p className={styles.qaDesc}>{action.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        
        <div className={styles.rightCol}>
          <Card className={styles.card}>
            <h3 className={styles.sectionTitle}>Recent Activity</h3>
            <div className={styles.timeline}>
              {ADMIN_DASHBOARD_RECENT_ACTIVITY.map((item) => (
                <div key={item.id} className={styles.timelineItem}>
                  <div className={`${styles.timelineDot} ${getActivityColorClass(item.type)}`}>
                    {getActivityIcon(item.type)}
                  </div>
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineText}>{item.text}</span>
                    <span className={styles.timelineTime}>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

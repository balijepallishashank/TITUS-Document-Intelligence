import React from 'react';
import { 
  TrendingUp, 
  PieChart, 
  Activity,
  FileText,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import styles from './AdminReports.module.css';
import { 
  ADMIN_REPORTS_SUMMARY_METRICS,
  ADMIN_REPORTS_MOCK_ACTIVITY,
  ADMIN_REPORTS_MOCK_CATEGORIES,
} from '../../mock';

const ICONS: { [key: string]: React.ReactNode } = {
  "Documents Uploaded": <FileText size={20} />,
  "Documents Converted": <TrendingUp size={20} />,
  "Pending Reviews": <Clock size={20} />,
  "Completed Reviews": <CheckCircle2 size={20} />,
};

export const AdminReports: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Reports & Analytics</h1>
          <p className={styles.subtitle}>Platform usage and document processing statistics.</p>
        </div>
        <div className={styles.dateFilter}>
          <select className={styles.select}>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        {ADMIN_REPORTS_SUMMARY_METRICS.map((metric, idx) => (
          <Card key={idx} className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>{metric.label}</span>
              <div className={styles.metricIcon} style={{ color: metric.color, backgroundColor: `${metric.color}12` }}>
                {ICONS[metric.label]}
              </div>
            </div>
            <div className={styles.metricValue}>{metric.value}</div>
            <div className={styles.metricTrendWrapper}>
              <span className={metric.trendDirection === 'up' ? styles.trendUp : styles.trendDown}>
                {metric.trend}
              </span>
              <span className={styles.trendLabel}>{metric.trendLabel}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <Card className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}><Activity size={18} /> Daily Activity</h3>
          </div>
          <div className={styles.barChartContainer}>
            {ADMIN_REPORTS_MOCK_ACTIVITY.map(item => (
              <div key={item.day} className={styles.barColumn}>
                <div className={styles.barWrapper}>
                  <div className={styles.barValue}>{item.value}</div>
                  <div className={styles.bar} style={{ height: `${item.value}%` }} />
                </div>
                <span className={styles.barLabel}>{item.day}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}><PieChart size={18} /> Most Used Categories</h3>
          </div>
          <div className={styles.categoryList}>
            {ADMIN_REPORTS_MOCK_CATEGORIES.map(cat => (
              <div key={cat.name} className={styles.categoryItem}>
                <div className={styles.catInfo}>
                  <div className={styles.catDot} style={{ backgroundColor: cat.color }} />
                  <span className={styles.catName}>{cat.name}</span>
                </div>
                <div className={styles.catProgressWrapper}>
                  <div className={styles.catProgressBar} style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }} />
                </div>
                <span className={styles.catPercentage}>{cat.percentage}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

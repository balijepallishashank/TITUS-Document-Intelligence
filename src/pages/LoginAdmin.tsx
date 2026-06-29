import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle, ArrowLeft, Shield } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Login.module.css';

export const LoginAdmin: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    setTimeout(() => {
      setIsLoading(false);
      navigate('/admin/dashboard');
    }, 800);
  };

  return (
    <div className={styles.loginWrapper}>
      <div className={styles.leftPane} style={{ backgroundColor: 'var(--bg-purple)' }}>
        <div className={styles.brandContainer}>
          <div className={styles.brandLogo} style={{ backgroundColor: 'var(--accent-purple)' }}>
            <Shield size={48} color="#FFFFFF" />
          </div>
          <h1 className={styles.brandTitle}>TITUS<br/>Administration</h1>
          <p className={styles.brandDescription}>
            Manage users, documents, categories and system configurations securely.
          </p>
        </div>
      </div>
      <div className={styles.rightPane}>
        <div style={{ maxWidth: '400px', width: '100%' }}>
          <Card className={styles.loginCard}>
            <div className={styles.cardHeader}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <Shield size={32} color="var(--accent-purple)" />
              </div>
              <h2 className={styles.cardTitle}>Administrator Sign In</h2>
              <p className={styles.cardSubtitle}>Enter your admin credentials.</p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              {error && (
                <div className={styles.errorMessage}>
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <Input 
                label="Email Address" 
                type="email" 
                placeholder="admin@titus.com" 
                required 
              />
              
              <Input 
                label="Password" 
                type={showPassword ? 'text' : 'password'} 
                placeholder="••••••••" 
                required 
                labelRight={<a href="#" className={styles.forgotPassword}>Forgot password?</a>}
                rightElement={
                  <button 
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
              
              <div className={styles.optionsRow}>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" className={styles.checkbox} />
                  Remember me
                </label>
              </div>
              
              <Button 
                type="submit" 
                variant="primary" 
                isLoading={isLoading} 
                style={{ width: '100%', marginTop: 'var(--space-8)', backgroundColor: 'var(--accent-purple)', borderColor: 'var(--accent-purple)' }}
              >
                Sign In
              </Button>
            </form>
          </Card>
          
          <div style={{ textAlign: 'center', marginTop: 'var(--space-24)' }}>
            <Link to="/login" style={{ color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
              <ArrowLeft size={16} /> Back to Portal Selection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useRef } from 'react';
import { 
  UploadCloud, File, RotateCcw, RotateCw, Trash2, 
  GripVertical, AlertTriangle, Image as ImageIcon,
  Settings2, Zap, ChevronDown, ChevronUp
} from 'lucide-react';
import clsx from 'clsx';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Stepper } from '../components/ui/Stepper';
import { useNavigate } from 'react-router-dom';
import styles from './Upload.module.css';

interface FileUpload {
  id: string;
  file: File;
  progress: number;
  rotation: number;
  lowDpi?: boolean;
}

const DOCUMENT_CATEGORIES = [
  'Question Paper',
  'Answer Key',
  'Assignment',
  'Lecture Notes',
  'Study Notes',
  'Lab Manual',
  'Worksheet',
  'Research Paper',
  'Project Report',
  'Circular',
  'Timetable',
  'Official Document',
  'Other'
];

const EXAM_CATEGORIES = ['Question Paper', 'Answer Key'];

export const Upload: React.FC = () => {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<FileUpload[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAcademic, setShowAcademic] = useState(false);
  
  const [metadata, setMetadata] = useState({
    title: '',
    category: '',
    subject: '',
    language: 'English',
    date: '',
    description: '',
    
    course: '',
    classGrade: '',
    semester: '',
    section: '',
    faculty: '',
    academicYear: '',
    batch: '',

    examName: '',
    examType: '',
    maxMarks: '',
    timeDuration: '',
    instructions: ''
  });

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles: File[]) => {
    const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'image/tiff'];
    const validFiles = newFiles.filter(f => validTypes.includes(f.type));
    
    const mapped = validFiles.map((f, i) => {
      const id = Math.random().toString(36).substring(7);
      
      // Start progress simulation
      let progressVal = 0;
      const interval = setInterval(() => {
        progressVal += Math.floor(Math.random() * 20) + 15;
        if (progressVal >= 100) {
          progressVal = 100;
          clearInterval(interval);
        }
        setFiles(prev => prev.map(item => item.id === id ? { ...item, progress: progressVal } : item));
      }, 100);

      return {
        id,
        file: f,
        progress: 0,
        rotation: 0,
        lowDpi: i % 3 === 1 
      };
    });
    setFiles((prev) => [...prev, ...mapped]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const rotateFile = (id: string, degrees: number) => {
    setFiles((prev) => prev.map(f => {
      if (f.id === id) {
        return { ...f, rotation: (f.rotation + degrees) % 360 };
      }
      return f;
    }));
  };

  const hasLowDpi = files.some(f => f.lowDpi);

  const isValid = () => {
    if (files.length === 0) return false;
    // Disable if any file is still uploading
    if (files.some(f => f.progress < 100)) return false;
    if (!showAdvanced) return true; 
    
    // Validating required fields in advanced
    if (EXAM_CATEGORIES.includes(metadata.category)) {
      if (!metadata.examName.trim()) return false;
    }
    
    return true; 
  };

  const handleProcess = () => {
    if (!isValid()) return;
    navigate('/processing');
  };

  const renderAdvancedForm = () => {
    const isExam = EXAM_CATEGORIES.includes(metadata.category);

    return (
      <form className={styles.metadataForm}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-12)' }}>
          <Input label="Document Title *" placeholder="Enter title" value={metadata.title} onChange={e => setMetadata({...metadata, title: e.target.value})} />
          
          <div className={styles.textareaWrapper}>
            <label className={styles.textareaLabel}>Document Category *</label>
            <select 
              className={styles.textarea} 
              value={metadata.category} 
              onChange={e => setMetadata({...metadata, category: e.target.value})}
              style={{ height: '42px', padding: '0 var(--space-12)' }}
            >
              <option value="" disabled>Select a category...</option>
              {DOCUMENT_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
          <Input label="Subject (Optional)" placeholder="e.g. Science" value={metadata.subject} onChange={e => setMetadata({...metadata, subject: e.target.value})} />
          <Input label="Language" placeholder="e.g. English" value={metadata.language} onChange={e => setMetadata({...metadata, language: e.target.value})} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-12)' }}>
          <Input label="Date (Optional)" type="date" value={metadata.date} onChange={e => setMetadata({...metadata, date: e.target.value})} />
        </div>

        <div className={styles.textareaWrapper}>
          <label className={styles.textareaLabel}>Description / Notes (Optional)</label>
          <textarea 
            className={styles.textarea} rows={2} placeholder="Add any notes here..."
            value={metadata.description} onChange={e => setMetadata({...metadata, description: e.target.value})}
          />
        </div>

        <div className={styles.sectionDivider} onClick={() => setShowAcademic(!showAcademic)} style={{ display: 'flex', alignItems: 'center', justifyItems: 'space-between', cursor: 'pointer', padding: 'var(--space-8) 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginTop: 'var(--space-8)' }}>
          <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between' }}>
            <strong style={{ color: 'var(--text-primary)', fontSize: '14px' }}>Academic Information (Optional)</strong>
            {showAcademic ? <ChevronUp size={18} color="var(--text-secondary)" /> : <ChevronDown size={18} color="var(--text-secondary)" />}
          </div>
        </div>

        {showAcademic && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)', padding: 'var(--space-8) 0', animation: 'fadeIn 200ms ease' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
              <Input label="Course" placeholder="e.g. B.Tech" value={metadata.course} onChange={e => setMetadata({...metadata, course: e.target.value})} />
              <Input label="Class / Grade" placeholder="e.g. Grade 12" value={metadata.classGrade} onChange={e => setMetadata({...metadata, classGrade: e.target.value})} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
              <Input label="Semester" placeholder="e.g. 1st Semester" value={metadata.semester} onChange={e => setMetadata({...metadata, semester: e.target.value})} />
              <Input label="Section" placeholder="e.g. A" value={metadata.section} onChange={e => setMetadata({...metadata, section: e.target.value})} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
              <Input label="Faculty / Teacher" placeholder="Name" value={metadata.faculty} onChange={e => setMetadata({...metadata, faculty: e.target.value})} />
              <Input label="Academic Year" placeholder="e.g. 2023-24" value={metadata.academicYear} onChange={e => setMetadata({...metadata, academicYear: e.target.value})} />
            </div>
            <Input label="Batch" placeholder="e.g. 2024" value={metadata.batch} onChange={e => setMetadata({...metadata, batch: e.target.value})} />
          </div>
        )}

        {isExam && (
          <div style={{ backgroundColor: 'var(--bg-info)', padding: 'var(--space-16)', borderRadius: 'var(--radius-input)', marginTop: 'var(--space-8)' }}>
            <h4 style={{ fontSize: '14px', marginBottom: 'var(--space-16)', color: 'var(--primary)' }}>Exam Information</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-12)', marginBottom: 'var(--space-12)' }}>
              <Input label="Exam Name *" placeholder="e.g. Mid Semester" value={metadata.examName} onChange={e => setMetadata({...metadata, examName: e.target.value})} />
              <div className={styles.textareaWrapper}>
                <label className={styles.textareaLabel}>Exam Type</label>
                <select 
                  className={styles.textarea} 
                  value={metadata.examType} 
                  onChange={e => setMetadata({...metadata, examType: e.target.value})}
                  style={{ height: '42px', padding: '0 var(--space-12)' }}
                >
                  <option value="">Select type...</option>
                  <option value="Unit Test">Unit Test</option>
                  <option value="Internal">Internal</option>
                  <option value="Mid Semester">Mid Semester</option>
                  <option value="End Semester">End Semester</option>
                  <option value="Practical">Practical</option>
                  <option value="Viva">Viva</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)', marginBottom: 'var(--space-12)' }}>
              <Input label="Maximum Marks" type="number" placeholder="e.g. 100" value={metadata.maxMarks} onChange={e => setMetadata({...metadata, maxMarks: e.target.value})} />
              <Input label="Time Duration" placeholder="e.g. 2 Hours" value={metadata.timeDuration} onChange={e => setMetadata({...metadata, timeDuration: e.target.value})} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-12)' }}>
              <Input label="Exam Date" type="date" value={metadata.date} onChange={e => setMetadata({...metadata, date: e.target.value})} />
              <div className={styles.textareaWrapper}>
                <label className={styles.textareaLabel}>Instructions (Optional)</label>
                <textarea 
                  className={styles.textarea} rows={2} placeholder="Any specific exam instructions..."
                  value={metadata.instructions} onChange={e => setMetadata({...metadata, instructions: e.target.value})}
                />
              </div>
            </div>
          </div>
        )}

        <div className={styles.actions} style={{ marginTop: 'var(--space-24)' }}>
          <Button variant="primary" size="lg" style={{ width: '100%' }} disabled={!isValid()} onClick={handleProcess} type="button">
            Read Document
          </Button>
        </div>
      </form>
    );
  };

  return (
    <div className={clsx("animate-fade-in", styles.pageWrapper)}>
      <Stepper currentStep="upload" />

      <div className={styles.header}>
        <h1 className={styles.title}>Upload Documents</h1>
        <p className={styles.subtitle}>Upload your handwritten document or PDF to begin converting it into an editable Word document.</p>
      </div>

      <div className={clsx(styles.grid, files.length > 0 ? styles.gridSplit : styles.gridSingle)}>
        <div className={styles.uploadCol}>
          <div
            className={clsx(styles.dropzone, isDragging && styles.active)}
            onDragEnter={handleDragEnter} onDragOver={handleDragEnter}
            onDragLeave={handleDragLeave} onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className={styles.uploadIllustration}>
              <UploadCloud size={64} className={styles.uploadIcon} />
            </div>
            <div className={styles.dropTitle}>Click to upload or drag and drop</div>
            <div className={styles.dropSubtitle}>Supports PDF, JPG, PNG, WEBP, TIFF (Max 50MB)</div>
            <Button variant="secondary" size="md" style={{ marginTop: 'var(--space-16)' }}>Browse Files</Button>
            <input type="file" ref={fileInputRef} style={{ display: 'none' }} multiple accept=".pdf,image/png,image/jpeg,image/webp,image/tiff" onChange={handleFileChange} />
          </div>

          {hasLowDpi && (
            <div className={styles.warningBanner}>
              <AlertTriangle size={20} />
              <span><strong>Low resolution detected:</strong> Some pages have a DPI below 150. Accuracy may be reduced.</span>
            </div>
          )}

          {files.length > 0 && (
            <div className={styles.thumbnailSection}>
              <h3 className={styles.sectionTitle}>Document Pages ({files.length})</h3>
              <div className={styles.thumbnailStrip}>
                {files.map((f, index) => (
                  <div key={f.id} className={styles.thumbnailCard}>
                    <div className={styles.thumbnailDragHandle}>
                      <GripVertical size={16} /> <span className={styles.pageNumber}>Page {index + 1}</span>
                    </div>
                    <div className={styles.thumbnailImageWrapper}>
                      <div className={styles.thumbnailPlaceholder} style={{ transform: `rotate(${f.rotation}deg)` }}>
                        {f.file.type.includes('pdf') ? <File size={32} /> : <ImageIcon size={32} />}
                      </div>
                      {f.lowDpi && <div className={styles.thumbnailWarning} title="Low DPI"><AlertTriangle size={14} /></div>}
                    </div>
                    <div className={styles.thumbnailToolbar}>
                      <button onClick={() => rotateFile(f.id, -90)} title="Rotate Left"><RotateCcw size={14} /></button>
                      <button onClick={() => rotateFile(f.id, 90)} title="Rotate Right"><RotateCw size={14} /></button>
                      <button onClick={() => rotateFile(f.id, 180)} title="Rotate 180°" style={{ fontSize: '10px', fontWeight: 'bold' }}>180°</button>
                      <button className={styles.trashBtn} onClick={() => removeFile(f.id)} title="Delete Page"><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {files.length > 0 && (
          <div className={styles.metadataCol}>
            
            {!showAdvanced && (
              <Card className={clsx(styles.metadataCard, "animate-fade-in")}>
                <div style={{ textAlign: 'center', padding: 'var(--space-24) 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-16)' }}>
                    <div style={{ padding: 'var(--space-16)', backgroundColor: 'var(--bg-warning)', color: 'var(--warning)', borderRadius: '50%' }}>
                      <Zap size={48} />
                    </div>
                  </div>
                  <h3 style={{ fontSize: 'var(--text-h4)', marginBottom: 'var(--space-8)' }}>Quick Read</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-32)', fontSize: '14px' }}>
                    Skip adding document details and immediately begin reading the document.
                  </p>
                  <Button variant="primary" size="lg" style={{ width: '100%', marginBottom: 'var(--space-16)' }} onClick={handleProcess}>
                    Read Document Now
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setShowAdvanced(true)}>
                    <Settings2 size={16} style={{ marginRight: '8px' }} /> Add Document Details
                  </Button>
                </div>
              </Card>
            )}

            {showAdvanced && (
              <Card className={clsx(styles.metadataCard, "animate-fade-in")}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
                  <h3 className={styles.sectionTitle} style={{ margin: 0 }}>Document Details</h3>
                  <Button variant="ghost" size="sm" onClick={() => setShowAdvanced(false)}>Cancel</Button>
                </div>
                
                {renderAdvancedForm()}
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

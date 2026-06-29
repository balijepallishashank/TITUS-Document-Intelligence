import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize, 
  RotateCw, Search, FileCheck, CheckCircle2, User, Loader2,
  Undo2, Redo2, Maximize2, PanelLeftClose, PanelRightClose,
  Link, Unlink, Hand
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Stepper } from '../components/ui/Stepper';
import { useNavigate } from 'react-router-dom';
import { triggerToast } from '../components/ui/ToastContainer';
import clsx from 'clsx';
import styles from './Review.module.css';

export const Review: React.FC = () => {
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isFitToScreen, setIsFitToScreen] = useState(false);

  // Auto-save simulation
  const [saveStatus, setSaveStatus] = useState<'Saving...' | 'Saved' | 'Changes Auto Saved'>('Changes Auto Saved');

  // Layout State
  const [leftWidth, setLeftWidth] = useState(45); // Percentage
  const [isDragging, setIsDragging] = useState(false);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [syncScroll, setSyncScroll] = useState(true);

  // Scroll Refs
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const isScrollingLeft = useRef(false);
  const isScrollingRight = useRef(false);

  // Synced Scrolling Logic
  useEffect(() => {
    const leftEl = leftScrollRef.current;
    const rightEl = rightScrollRef.current;

    if (!leftEl || !rightEl || !syncScroll) return;

    const handleLeftScroll = () => {
      if (isScrollingRight.current) {
        isScrollingRight.current = false;
        return;
      }
      isScrollingLeft.current = true;
      
      const leftPercentage = leftEl.scrollTop / (leftEl.scrollHeight - leftEl.clientHeight);
      rightEl.scrollTop = leftPercentage * (rightEl.scrollHeight - rightEl.clientHeight);
    };

    const handleRightScroll = () => {
      if (isScrollingLeft.current) {
        isScrollingLeft.current = false;
        return;
      }
      isScrollingRight.current = true;
      
      const rightPercentage = rightEl.scrollTop / (rightEl.scrollHeight - rightEl.clientHeight);
      leftEl.scrollTop = rightPercentage * (leftEl.scrollHeight - leftEl.clientHeight);
    };

    leftEl.addEventListener('scroll', handleLeftScroll);
    rightEl.addEventListener('scroll', handleRightScroll);

    return () => {
      leftEl.removeEventListener('scroll', handleLeftScroll);
      rightEl.removeEventListener('scroll', handleRightScroll);
    };
  }, [syncScroll]);

  // Resizing Logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const newWidth = (e.clientX / window.innerWidth) * 100;
      if (newWidth > 20 && newWidth < 80) {
        setLeftWidth(newWidth);
      }
    };

    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFull = document.fullscreenElement !== null;
      setIsFullscreen(isCurrentlyFull);
      if (isCurrentlyFull) {
        triggerToast('success', 'View Control', 'Entered Fullscreen Mode.');
      } else {
        triggerToast('success', 'View Control', 'Exited Fullscreen Mode.');
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      workspaceRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const handleTextChange = () => {
    setSaveStatus('Saving...');
    setTimeout(() => setSaveStatus('Saved'), 1000);
    setTimeout(() => setSaveStatus('Changes Auto Saved'), 3000);
  };

  const renderHighlightedText = () => {
    return (
      <div style={{ fontFamily: 'Arial, sans-serif' }}>
        <h1 style={{ fontSize: '16pt', fontWeight: 'bold', marginBottom: '16px' }}>Biology Midterm - Grade 11</h1>
        <h2 style={{ fontSize: '14pt', fontWeight: 'bold', marginTop: '24px', marginBottom: '12px' }}>Section A: Multiple Choice</h2>
        
        <p style={{ fontSize: '12pt', lineHeight: 1.5, marginBottom: '16px' }}>
          1. Which of the following is the primary function of the mitochondria?
        </p>
        <p style={{ fontSize: '12pt', lineHeight: 1.5, marginBottom: '16px', paddingLeft: '24px' }}>
          a) Protein synthesis<br/>
          b) <span className={styles.highlightYellow} title="Confidence: 68%. Alternative: Cellular">Celluler</span> respiration<br/>
          c) Photosynthesis<br/>
          d) Waste elimination
        </p>

        <h2 style={{ fontSize: '14pt', fontWeight: 'bold', marginTop: '24px', marginBottom: '12px' }}>Section B: Short Answer</h2>
        
        <p style={{ fontSize: '12pt', lineHeight: 1.5, marginBottom: '16px' }}>
          2. Explain the process of <span className={styles.highlightRed} onClick={(e) => {
            const target = e.currentTarget;
            target.outerHTML = '<input type="text" class="' + styles.inlineInput + '" placeholder="Type correction here..." autofocus />';
          }} title="Unable to recognize this text. Please verify using the original document.">[UNREADABLE]</span> in plant cells.
        </p>
        
        {/* Added extra content to demonstrate scrolling */}
        <p style={{ fontSize: '12pt', lineHeight: 1.5, marginBottom: '16px' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
        <p style={{ fontSize: '12pt', lineHeight: 1.5, marginBottom: '16px' }}>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?
        </p>
      </div>
    );
  };

  return (
    <div ref={workspaceRef} className={clsx("animate-fade-in", styles.reviewContainer, isFullscreen && styles.fullscreenMode)}>
      
      {/* 1. Compact Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} style={{ padding: '0 8px', marginRight: '8px' }}>
            <ChevronLeft size={18} />
          </Button>
          <h1 className={styles.documentTitle}>Biology Midterm.pdf</h1>
          <span className={styles.metaBadge}>Page 2 of 10</span>
          <span className={styles.statusBadge}>Needs Review</span>
        </div>
        
        <div className={styles.headerRight}>
          <div className={styles.autoSave}>
            {saveStatus === 'Saving...' && <Loader2 size={14} className="animate-spin" />}
            {saveStatus !== 'Saving...' && <CheckCircle2 size={14} color="var(--success)" />}
            {saveStatus}
          </div>
          <div className={styles.userProfile}>
            <User size={18} />
          </div>
        </div>
      </div>

      {/* 2. Compact Stepper */}
      <div className={styles.stepperWrapper}>
        <Stepper currentStep="review" compact />
      </div>

      {/* 3. Compact Thumbnail Strip */}
      <div className={styles.thumbnailStrip}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(page => (
          <div key={page} className={clsx(styles.thumbnail, page === 2 && styles.thumbnailActive)}>
            <div className={styles.thumbnailImage}>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>P{page}</span>
            </div>
            <span className={styles.thumbnailLabel}>{page}</span>
          </div>
        ))}
      </div>

      {/* 4. Main Split View */}
      <div className={styles.splitView}>
        
        {/* Left Panel: Original Document */}
        {!leftCollapsed && (
          <div 
            className={styles.leftPanel} 
            style={{ width: rightCollapsed ? '100%' : `${leftWidth}%` }}
          >
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>Original Document</span>
              
              <div className={styles.panelToolbar}>
                <button className={styles.iconBtn} title="Pan"><Hand size={16} /></button>
                <div className={styles.divider} />
                <button className={styles.iconBtn} onClick={() => { setZoom(z => Math.max(50, z - 10)); setIsFitToScreen(false); }} title="Zoom Out"><ZoomOut size={16} /></button>
                <span className={styles.zoomText}>{isFitToScreen ? 'Fit' : `${zoom}%`}</span>
                <button className={styles.iconBtn} onClick={() => { setZoom(z => Math.min(200, z + 10)); setIsFitToScreen(false); }} title="Zoom In"><ZoomIn size={16} /></button>
                <button className={styles.iconBtn} onClick={() => { setZoom(100); setIsFitToScreen(false); }} title="Reset Zoom">1:1</button>
                <div className={styles.divider} />
                <button className={styles.iconBtn} onClick={() => setRotation(r => (r + 90) % 360)} title="Rotate"><RotateCw size={16} /></button>
                <button 
                  className={clsx(styles.iconBtn, isFitToScreen && styles.iconBtnActive)} 
                  onClick={() => { setIsFitToScreen(!isFitToScreen); triggerToast('success', 'View Control', 'Document fitted to screen.'); }} 
                  title="Fit to Screen"
                >
                  <Maximize size={16} />
                </button>
                <button 
                  className={clsx(styles.iconBtn, isFullscreen && styles.iconBtnActive)} 
                  onClick={toggleFullscreen} 
                  title="Fullscreen"
                >
                  <Maximize2 size={16} />
                </button>
                <div className={styles.divider} />
                <button className={styles.iconBtn} onClick={() => setLeftCollapsed(true)} title="Collapse Panel"><PanelLeftClose size={16} /></button>
              </div>
            </div>

            <div className={styles.panelContent} style={{ backgroundColor: '#e5e7eb' }} ref={leftScrollRef}>
              <div className={styles.documentWrapper} style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div 
                  className={styles.documentCanvas}
                  style={isFitToScreen ? {
                    width: 'auto',
                    height: '100%',
                    maxWidth: '100%',
                    maxHeight: '100%',
                    margin: '0 auto',
                    transform: `rotate(${rotation}deg)`,
                    aspectRatio: '5 / 7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  } : { 
                    width: `${zoom * 5}px`, 
                    height: `${zoom * 7}px`, 
                    transform: `rotate(${rotation}deg)` 
                  }}
                >
                  <div style={{ padding: '40px', color: '#ccc', textAlign: 'center' }}>
                    [Original Handwritten Image Rendered Here]
                    <br/><br/>
                    (Scroll to test sync)
                    <br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>
                    More Content
                    <br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>
                    More Content
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.panelFooter}>
              <button className={styles.textBtn} disabled><ChevronLeft size={16}/> Prev</button>
              <span className={styles.pageIndicatorText}>Page 2</span>
              <button className={styles.textBtn}>Next <ChevronRight size={16}/></button>
            </div>
          </div>
        )}

        {/* Draggable Divider */}
        {!leftCollapsed && !rightCollapsed && (
          <div 
            className={styles.resizeHandle}
            onMouseDown={() => setIsDragging(true)}
            title="Drag to resize"
          >
            <div className={styles.resizeHandleInner} />
          </div>
        )}

        {/* Right Panel: Extracted Text */}
        {!rightCollapsed && (
          <div 
            className={styles.rightPanel}
            style={{ width: leftCollapsed ? '100%' : `calc(${100 - leftWidth}% - 12px)` }} // 12px for divider width
          >
            <div className={styles.panelHeader}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                {leftCollapsed && (
                  <button className={styles.iconBtn} onClick={() => setLeftCollapsed(false)} title="Expand Left Panel">
                    <PanelLeftClose size={16} style={{ transform: 'rotate(180deg)' }} />
                  </button>
                )}
                <span className={styles.panelTitle}>Extracted Text</span>
              </div>
              
              <div className={styles.panelToolbar}>
                <button className={styles.iconBtn} title="Undo"><Undo2 size={16} /></button>
                <button className={styles.iconBtn} title="Redo"><Redo2 size={16} /></button>
                <div className={styles.divider} />
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <Search size={14} style={{ position: 'absolute', left: '8px', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    placeholder="Search text..." 
                    className={styles.searchInput}
                  />
                  <span style={{ position: 'absolute', right: '8px', fontSize: '11px', color: 'var(--text-muted)', cursor: 'pointer' }}>Next</span>
                </div>
                <div className={styles.divider} />
                <button 
                  className={clsx(styles.iconBtn, syncScroll && styles.iconBtnActive)} 
                  onClick={() => setSyncScroll(!syncScroll)} 
                  title={syncScroll ? "Disable Synced Scrolling" : "Enable Synced Scrolling"}
                >
                  {syncScroll ? <Link size={16} /> : <Unlink size={16} />}
                </button>
                <div className={styles.divider} />
                <button className={styles.iconBtn} onClick={() => setRightCollapsed(true)} title="Collapse Panel"><PanelRightClose size={16} /></button>
              </div>
            </div>

            <div className={styles.panelContent} ref={rightScrollRef}>
              <div className={styles.wordEditorContainer}>
                <div 
                  className={styles.wordEditorPage} 
                  contentEditable 
                  suppressContentEditableWarning
                  onInput={handleTextChange}
                >
                  {renderHighlightedText()}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Placeholder if Right is collapsed */}
        {rightCollapsed && (
           <div className={styles.collapsedSidebarRight}>
             <button className={styles.iconBtn} onClick={() => setRightCollapsed(false)} title="Expand Text Panel">
               <PanelRightClose size={16} style={{ transform: 'rotate(180deg)' }} />
             </button>
           </div>
        )}

      </div>

      {/* 5. Bottom Action Bar */}
      <div className={styles.bottomActionBar}>
        <div className={styles.actionGroup}>
          <Button variant="ghost" onClick={() => navigate('/')}>
            Exit Review
          </Button>
          <Button variant="secondary">
            Save Draft
          </Button>
        </div>

        <div className={styles.actionGroup}>
          <Button variant="primary" size="lg" onClick={() => navigate('/generating-word')} style={{ padding: '0 var(--space-48)', fontSize: '1.1rem' }}>
            <FileCheck size={20} /> Create Word Document
          </Button>
        </div>
      </div>
    </div>
  );
};

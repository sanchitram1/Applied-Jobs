import { useState } from 'react';
import type { Application } from '../types';
import './TallyMarks.css';

interface TallyMarksProps {
  count: number;
  applications: Application[];
}

const TallyMarks = ({ count, applications }: TallyMarksProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Create groups of 5 tally marks
  const groups = Math.floor(count / 5);
  const remainder = count % 5;

  const renderTallyGroup = () => {
    const marks = [];
    
    // Render complete groups of 5
    for (let i = 0; i < groups; i++) {
      marks.push(
        <div key={`group-${i}`} className="tally-group">
          <div className="tally-base">||||</div>
          <div className="tally-cross">/</div>
        </div>
      );
    }
    
    // Render remaining marks
    if (remainder > 0) {
      marks.push(
        <div key="remainder" className="tally-group">
          <div className="tally-base">{'|'.repeat(remainder)}</div>
        </div>
      );
    }
    
    return marks;
  };

  const renderApplicationDetails = (app: Application, index: number) => {
    const isHovered = hoveredIndex === index;
    return (
      <div
        key={app.id}
        className={`application-item ${isHovered ? 'hovered' : ''}`}
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {isHovered && (
          <div className="application-tooltip">
            {new Date(app.date).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' })} {app.company}, Inc.<br />
            {app.position}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="tally-marks">
      <div className="tally-display">
        {renderTallyGroup()}
      </div>
      <div className="applications-overlay">
        {applications.map((app, index) => renderApplicationDetails(app, index))}
      </div>
    </div>
  );
};

export default TallyMarks;
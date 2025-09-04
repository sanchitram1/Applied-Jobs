import { useState } from 'react';
import type { Application } from '../types';
import './TallyMarks.css';

interface TallyMarksProps {
  count: number;
  applications: Application[];
}

const TallyMarks = ({ count }: TallyMarksProps) => {
  // TODO: Implement proper tally marks where every 5th mark crosses through the previous 4
  // For now, just show simple lines until we hit 10, then move to next row
  
  const renderSimpleTallyMarks = () => {
    const marks = [];
    const linesPerRow = 10;
    const rows = Math.ceil(count / linesPerRow);
    
    for (let row = 0; row < rows; row++) {
      const marksInThisRow = Math.min(linesPerRow, count - (row * linesPerRow));
      marks.push(
        <div key={`row-${row}`} className="tally-row">
          {'|'.repeat(marksInThisRow)}
        </div>
      );
    }
    
    return marks;
  };

  // Commenting out tooltip functionality for now
  // const renderApplicationDetails = (app: Application, index: number) => {
  //   const isHovered = hoveredIndex === index;
  //   return (
  //     <div
  //       key={app.id}
  //       className={`application-item ${isHovered ? 'hovered' : ''}`}
  //       onMouseEnter={() => setHoveredIndex(index)}
  //       onMouseLeave={() => setHoveredIndex(null)}
  //     >
  //       {isHovered && (
  //         <div className="application-tooltip">
  //           {new Date(app.date).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' })} {app.company}, Inc.<br />
  //           {app.position}
  //         </div>
  //       )}
  //     </div>
  //   );
  // };

  return (
    <div className="tally-marks">
      <div className="tally-display">
        {renderSimpleTallyMarks()}
      </div>
      {/* Tooltip functionality commented out for now */}
      {/* <div className="applications-overlay">
        {applications.map((app, index) => renderApplicationDetails(app, index))}
      </div> */}
    </div>
  );
};

export default TallyMarks;
import React from 'react';

const TableSkeleton = () => {
  return (
    <div className="skeleton-container" aria-hidden="true" style={{ padding: 0 }}>
      <table className="customer-table" style={{ borderCollapse: 'collapse', width: '100%', tableLayout: 'fixed' }}>
        <thead>
          <tr style={{ height: '48px' }}>
            <th style={{ width: '40px' }}><div className="skeleton-cell" style={{ width: '20px', height: '18px' }}><div className="shimmer-wrapper"></div></div></th>
            <th style={{ width: '15%' }}><div className="skeleton-cell" style={{ width: '60%', height: '14px' }}><div className="shimmer-wrapper"></div></div></th>
            <th style={{ width: '22%' }}><div className="skeleton-cell" style={{ width: '70%', height: '14px' }}><div className="shimmer-wrapper"></div></div></th>
            <th style={{ width: '12%' }}><div className="skeleton-cell" style={{ width: '50%', height: '14px' }}><div className="shimmer-wrapper"></div></div></th>
            <th style={{ width: '10%' }}><div className="skeleton-cell" style={{ width: '40%', height: '14px' }}><div className="shimmer-wrapper"></div></div></th>
            <th style={{ width: '12%' }}><div className="skeleton-cell" style={{ width: '60%', height: '14px' }}><div className="shimmer-wrapper"></div></div></th>
            <th style={{ width: '12%' }}><div className="skeleton-cell" style={{ width: '50%', height: '14px' }}><div className="shimmer-wrapper"></div></div></th>
            <th style={{ width: '100px' }}><div className="skeleton-cell" style={{ width: '70px', height: '18px' }}><div className="shimmer-wrapper"></div></div></th>
          </tr>
        </thead>
        <tbody>
          {[...Array(8)].map((_, i) => (
            <tr key={i} style={{ height: '52px' }}>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '20px', height: '18px' }}><div className="shimmer-wrapper"></div></div></td>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '70%', height: '14px' }}><div className="shimmer-wrapper"></div></div></td>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '80%', height: '14px' }}><div className="shimmer-wrapper"></div></div></td>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '60%', height: '14px' }}><div className="shimmer-wrapper"></div></div></td>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '50%', height: '14px' }}><div className="shimmer-wrapper"></div></div></td>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '60%', height: '14px' }}><div className="shimmer-wrapper"></div></div></td>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '40%', height: '14px' }}><div className="shimmer-wrapper"></div></div></td>
              <td style={{ padding: '12px 16px' }}><div className="skeleton-cell" style={{ width: '60px', height: '18px' }}><div className="shimmer-wrapper"></div></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(TableSkeleton);

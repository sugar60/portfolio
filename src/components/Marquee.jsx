import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Marquee() {
  const items = [...portfolioData.marquee, ...portfolioData.marquee];

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {items.map((text, index) => (
          <div key={index} className="marquee-item">
            <span>{text}</span>
            <span className="symbol">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

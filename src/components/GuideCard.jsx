import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle, Lightbulb, Star, CheckCircle2, Calendar } from 'lucide-react';
import './GuideCard.css';

export default function GuideCard({ index, content }) {
  const { t } = useTranslation();
  const lines = content.trim().split('\n');
  const titleLine = lines[0];
  const bodyLines = lines.slice(1);

  // ---- Translated labels ----
  const fuelMonWed     = t('fuelMonWed');
  const fuelUnits      = t('fuelUnits');
  const fuelReq        = t('fuelRequirement');
  const fuelWeeks      = t('fuelFirstWeeks');
  const iceCaveDays    = t('iceCaveDays', { returnObjects: true });

  // ---- Helpers ----
  const HighlightedText = ({ text }) => {
    const parts = text.split(/(Lv\.\d+|\b\d{1,3}(?:,\d{3})+\b)/g);
    return (
      <span>
        {parts.map((part, i) => {
          if (/^(Lv\.\d+|\d{1,3}(?:,\d{3})+)$/.test(part)) {
            const isDangerNum = part === '5,000' || part === '700';
            return (
              <strong key={i} className={`highlight-number ${isDangerNum ? 'text-amber' : 'text-cyan'}`}>
                {part}
              </strong>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </span>
    );
  };

  const renderLine = (line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={idx} className="spacer" />;

    // Danger box
    if (trimmed.startsWith('❗') || trimmed.startsWith('⚠️')) {
      return (
        <div key={idx} className="info-box danger-box">
          <AlertCircle size={18} className="box-icon" />
          <div className="box-content">
            <HighlightedText text={trimmed.replace(/^[❗⚠️]\s*/, '')} />
          </div>
        </div>
      );
    }

    // Tip / Info box
    if (trimmed.startsWith('💡') || trimmed.startsWith('⭐')) {
      const icon = trimmed.startsWith('💡')
        ? <Lightbulb size={18} className="box-icon" />
        : <Star size={18} className="box-icon" />;
      return (
        <div key={idx} className="info-box warning-box">
          {icon}
          <div className="box-content">
            <HighlightedText text={trimmed.replace(/^[💡⭐]\s*/, '')} />
          </div>
        </div>
      );
    }

    // Mastery +5 flow tags
    if (trimmed.includes('+5')) {
      return (
        <div key={idx} className="mastery-tag">
          <CheckCircle2 size={16} className="tag-icon" />
          <span><HighlightedText text={trimmed.replace(/^[^\w\s\u0E00-\u0E7F]{1,3}\s*/, '')} /></span>
        </div>
      );
    }

    // Short chip tags
    const isBullet = /^[^\w\s\u0E00-\u0E7F]{1,3}\s/.test(trimmed);
    const noBulletText = trimmed.replace(/^[^\w\s\u0E00-\u0E7F]{1,3}\s*/, '');

    if (isBullet && noBulletText.length < 30 && !noBulletText.includes('Lv.')) {
      return (
        <div key={idx} className="item-tag">{trimmed}</div>
      );
    }

    // Normal bullet
    if (isBullet) {
      return (
        <div key={idx} className="bullet-line">
          <span className="bullet-icon">🔹</span>
          <span className="bullet-text">
            <HighlightedText text={noBulletText} />
          </span>
        </div>
      );
    }

    // Sub-heading
    if (trimmed.length > 0 && trimmed.length < 40 && !/\s{2,}/.test(trimmed) && !isBullet) {
      return <h3 key={idx} className="subheading">{trimmed}</h3>;
    }

    // Paragraph
    return (
      <p key={idx} className="text-line">
        <HighlightedText text={trimmed} />
      </p>
    );
  };

  const isFuelCard     = index === 3;
  const isMasteryCard  = index === 6;
  const isIceCaveCard  = index === 8;

  // Lines to skip in fuel card (already shown in stat boxes)
  const fuelSkipWords = ['700', '5,000', '5000'];

  return (
    <div className={`guide-card glass-card card-index-${index}`}>
      <div className="card-header">
        <div className="card-icon">
          {titleLine.match(/^(\p{Emoji_Presentation}|\p{Emoji}\uFE0F)/u)?.[0] || '📌'}
        </div>
        <h2>{titleLine.replace(/^(\p{Emoji_Presentation}|\p{Emoji}\uFE0F)\s*\d{1,2}\s*[)）]\s*/u, '')}</h2>
      </div>

      <div className="card-body">

        {/* ── Card 3: Fuel Stat Boxes ── */}
        {isFuelCard && (
          <div className="fuel-stats-container">
            <div className="fuel-stat-box outline-amber">
              <span className="stat-label">{fuelMonWed}</span>
              <strong className="stat-value text-amber">700</strong>
              <small className="stat-unit">{fuelUnits}</small>
            </div>
            <div className="fuel-stat-box outline-cyan">
              <span className="stat-label">{fuelReq}</span>
              <strong className="stat-value text-cyan">5,000</strong>
              <small className="stat-unit">{fuelWeeks}</small>
            </div>
          </div>
        )}

        {/* ── Card 8: Ice Cave Open Days ── */}
        {isIceCaveCard && Array.isArray(iceCaveDays) && (
          <div className="ice-cave-days">
            <Calendar size={18} className="cave-cal-icon" />
            <div className="cave-day-chips">
              {iceCaveDays.map((day, i) => (
                <span key={i} className="cave-day-chip">{day}</span>
              ))}
            </div>
          </div>
        )}

        {/* ── Main content lines ── */}
        <div className={`content-lines ${isMasteryCard ? 'flow-layout' : ''}`}>
          {bodyLines.map((line, idx) => {
            // Skip lines whose key numbers are already in stat boxes
            if (isFuelCard && fuelSkipWords.some(w => line.includes(w))) return null;
            // Skip ice cave opening-days line (already shown above)
            if (isIceCaveCard && /จันทร์|月曜|Mon|월요|Thứ Hai|周一/i.test(line) && /ศุกร์|金曜|Fri|금요|Thứ Sáu|周五/i.test(line)) return null;
            return renderLine(line, idx);
          })}
        </div>
      </div>
    </div>
  );
}

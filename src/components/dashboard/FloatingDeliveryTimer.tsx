'use client';

import { useEffect, useRef, useState } from 'react';
import { Clock, Upload, GripVertical } from 'lucide-react';

interface FloatingDeliveryTimerProps {
  offerPrice: string;
  remainingMs: number;
  totalMs: number;
  onUploadClick: () => void;
}

function formatCountdown(ms: number) {
  if (ms <= 0) return '00:00:00';
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  if (days > 0) {
    return `${days}d ${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m`;
  }
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

export default function FloatingDeliveryTimer({
  offerPrice,
  remainingMs,
  totalMs,
  onUploadClick,
}: FloatingDeliveryTimerProps) {
  const [displayMs, setDisplayMs] = useState(remainingMs);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(null);
  const isOverdue = displayMs <= 0;
  const progress = totalMs > 0 ? Math.max(0, Math.min(1, displayMs / totalMs)) : 0;

  useEffect(() => {
    setDisplayMs(remainingMs);
    const interval = setInterval(() => {
      setDisplayMs((prev) => Math.max(0, prev - 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [remainingMs]);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('.delivery-timer-upload')) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    setPos({
      x: dragRef.current.originX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.originY + (e.clientY - dragRef.current.startY),
    });
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      className="floating-delivery-timer"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div className="floating-delivery-timer-drag">
        <GripVertical size={14} />
      </div>
      <button type="button" className="delivery-timer-upload floating-delivery-timer-body" onClick={onUploadClick}>
        <div className="floating-delivery-timer-ring" style={{ background: `conic-gradient(#7c3aed ${progress * 360}deg, #e9d5ff 0deg)` }}>
          <div className="floating-delivery-timer-inner">
            <Clock size={18} color={isOverdue ? '#dc2626' : '#7c3aed'} />
            <span className={`floating-delivery-timer-time${isOverdue ? ' overdue' : ''}`}>
              {isOverdue ? 'Due now' : formatCountdown(displayMs)}
            </span>
            <span className="floating-delivery-timer-label">Delivery timer · {offerPrice}</span>
            <span className="floating-delivery-timer-action">
              <Upload size={12} /> Upload .zip deliverables
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

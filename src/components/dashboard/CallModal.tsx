'use client';

import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff } from 'lucide-react';

export type CallEndReason = 'cancelled' | 'declined' | 'no_answer' | 'completed';

interface CallModalProps {
  type: 'audio' | 'video';
  recipientName: string;
  recipientAvatar: string;
  recipientOnline?: boolean;
  onEndCall: () => void;
  onCallEnded?: (reason: CallEndReason) => void;
}

type CallStatus = 'ringing' | 'connecting' | 'connected' | 'declined' | 'no_answer';

export default function CallModal({
  type,
  recipientName,
  recipientAvatar,
  recipientOnline = true,
  onEndCall,
  onCallEnded,
}: CallModalProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(type === 'audio');
  const [callStatus, setCallStatus] = useState<CallStatus>('ringing');
  const [duration, setDuration] = useState(0);
  const [mediaError, setMediaError] = useState<string | null>(null);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const simulationRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearSimulationTimers = () => {
    simulationRef.current.forEach(clearTimeout);
    simulationRef.current = [];
  };

  const scheduleSimulation = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    simulationRef.current.push(id);
  };

  const closeWithStatus = (reason: CallEndReason, status: CallStatus) => {
    clearSimulationTimers();
    setCallStatus(status);
    onCallEnded?.(reason);
    setTimeout(onEndCall, 2200);
  };

  const handleCancel = () => {
    clearSimulationTimers();
    onCallEnded?.(callStatus === 'connected' ? 'completed' : 'cancelled');
    onEndCall();
  };

  // Outbound signaling: ring first — media starts only after the receiver answers
  useEffect(() => {
    if (!recipientOnline) {
      scheduleSimulation(() => closeWithStatus('no_answer', 'no_answer'), 12000);
      return () => clearSimulationTimers();
    }

    const ringDuration = 5000 + Math.floor(Math.random() * 7000);
    const outcomeRoll = Math.random();

    if (outcomeRoll < 0.65) {
      scheduleSimulation(() => {
        setCallStatus('connecting');
        scheduleSimulation(() => setCallStatus('connected'), 1200);
      }, ringDuration);
    } else if (outcomeRoll < 0.8) {
      scheduleSimulation(() => closeWithStatus('declined', 'declined'), ringDuration);
    } else {
      scheduleSimulation(() => closeWithStatus('no_answer', 'no_answer'), 30000);
    }

    return () => clearSimulationTimers();
  }, [recipientOnline]);

  useEffect(() => {
    if (callStatus !== 'connected') return;

    const interval = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [callStatus]);

  useEffect(() => {
    if (callStatus !== 'connected') return;

    let cancelled = false;

    const startMedia = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        if (!cancelled) {
          setMediaError('Microphone access is not supported in this browser.');
        }
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: type === 'video',
          audio: true,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        setMediaError(null);
        if (localVideoRef.current && type === 'video') {
          localVideoRef.current.srcObject = stream;
        }
      } catch (error) {
        if (cancelled) return;
        const err = error as DOMException;
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          setMediaError(
            type === 'video'
              ? 'Camera and microphone access was denied. Allow permissions in your browser settings to continue.'
              : 'Microphone access was denied. Allow permissions in your browser settings to continue.'
          );
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          setMediaError('No microphone or camera was found on this device.');
        } else {
          setMediaError('Unable to access your microphone or camera.');
        }
      }
    };

    startMedia();

    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [callStatus, type]);

  useEffect(() => () => clearSimulationTimers(), []);

  const toggleMute = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = isMuted;
      });
    }
    setIsMuted(!isMuted);
  };

  const toggleVideo = () => {
    if (streamRef.current && type === 'video') {
      streamRef.current.getVideoTracks().forEach((track) => {
        track.enabled = isVideoOff;
      });
    }
    setIsVideoOff(!isVideoOff);
  };

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const statusLabel = (() => {
    switch (callStatus) {
      case 'ringing':
        return recipientOnline ? 'Ringing…' : 'Calling…';
      case 'connecting':
        return 'Connecting…';
      case 'connected':
        return formatDuration(duration);
      case 'declined':
        return 'Call declined';
      case 'no_answer':
        return 'No answer';
      default:
        return '';
    }
  })();

  const isRinging = callStatus === 'ringing' || callStatus === 'connecting';
  const isEnded = callStatus === 'declined' || callStatus === 'no_answer';
  const showMediaControls = callStatus === 'connected';

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#1e293b',
        borderRadius: '24px',
        width: '100%',
        maxWidth: type === 'video' ? '800px' : '400px',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ margin: 0, color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>{recipientName}</h2>
          <p style={{
            margin: '0.5rem 0 0 0',
            color: callStatus === 'connected' ? '#10b981' : isEnded ? '#f87171' : '#94a3b8',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            {isRinging && callStatus === 'ringing'
              ? `${type === 'video' ? 'Video' : 'Audio'} call · ${statusLabel}`
              : statusLabel}
          </p>
          {isRinging && callStatus === 'ringing' && (
            <p style={{ margin: '0.5rem 0 0 0', color: '#64748b', fontSize: '0.8rem' }}>
              Waiting for {recipientName} to answer…
            </p>
          )}
          {mediaError && (
            <p style={{ margin: '0.75rem 0 0 0', color: '#fca5a5', fontSize: '0.85rem', lineHeight: 1.4 }}>
              {mediaError}
            </p>
          )}
        </div>

        <div style={{
          height: type === 'video' ? '400px' : '200px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f172a'
        }}>
          {showMediaControls && type === 'video' && !isVideoOff ? (
            <>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2.5rem', fontWeight: 700 }}>
                  {recipientAvatar}
                </div>
              </div>
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  right: '1rem',
                  width: '160px',
                  height: '120px',
                  backgroundColor: 'black',
                  borderRadius: '12px',
                  objectFit: 'cover',
                  border: '2px solid rgba(255,255,255,0.2)'
                }}
              />
            </>
          ) : (
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              backgroundColor: '#334155',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2.5rem',
              fontWeight: 700,
              boxShadow: isRinging ? '0 0 0 0 rgba(255,255,255,0.1)' : '0 0 0 20px rgba(16, 185, 129, 0.1)',
              transition: 'all 1s ease-in-out',
              animation: isRinging ? 'call-pulse 2s infinite' : 'none'
            }}>
              {recipientAvatar}
            </div>
          )}

          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes call-pulse {
              0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.2); }
              70% { box-shadow: 0 0 0 30px rgba(255, 255, 255, 0); }
              100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
            }
          `}} />
        </div>

        <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center', gap: '1.5rem', backgroundColor: '#1e293b' }}>
          {showMediaControls && (
            <>
              <button
                onClick={toggleMute}
                style={{ width: '56px', height: '56px', borderRadius: '50%', border: 'none', backgroundColor: isMuted ? '#ef4444' : 'rgba(255,255,255,0.1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
              >
                {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
              </button>

              {type === 'video' && (
                <button
                  onClick={toggleVideo}
                  style={{ width: '56px', height: '56px', borderRadius: '50%', border: 'none', backgroundColor: isVideoOff ? '#ef4444' : 'rgba(255,255,255,0.1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  {isVideoOff ? <VideoOff size={24} /> : <VideoIcon size={24} />}
                </button>
              )}
            </>
          )}

          <button
            onClick={handleCancel}
            title={isRinging ? 'Cancel call' : 'End call'}
            style={{ width: '56px', height: '56px', borderRadius: '50%', border: 'none', backgroundColor: '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', transform: 'rotate(135deg)' }}
          >
            <PhoneOff size={24} style={{ transform: 'rotate(-135deg)' }} />
          </button>
        </div>
      </div>
    </div>
  );
}

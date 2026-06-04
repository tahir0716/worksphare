'use client';

import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff } from 'lucide-react';

interface CallModalProps {
  type: 'audio' | 'video';
  recipientName: string;
  recipientAvatar: string;
  onEndCall: () => void;
}

export default function CallModal({ type, recipientName, recipientAvatar, onEndCall }: CallModalProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(type === 'audio');
  const [callStatus, setCallStatus] = useState('Connecting...');
  const [duration, setDuration] = useState(0);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    // Simulate call connection
    const timer = setTimeout(() => {
      setCallStatus('Connected');
    }, 2000);

    let interval: NodeJS.Timeout;
    if (callStatus === 'Connected') {
      interval = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [callStatus]);

  useEffect(() => {
    // Request media devices
    const startMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: type === 'video',
          audio: true,
        });
        streamRef.current = stream;
        if (localVideoRef.current && type === 'video') {
          localVideoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing media devices", error);
      }
    };

    startMedia();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [type]);

  const toggleMute = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach(track => {
        track.enabled = isMuted;
      });
    }
    setIsMuted(!isMuted);
  };

  const toggleVideo = () => {
    if (streamRef.current && type === 'video') {
      streamRef.current.getVideoTracks().forEach(track => {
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
        {/* Header */}
        <div style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ margin: 0, color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>{recipientName}</h2>
          <p style={{ margin: '0.5rem 0 0 0', color: callStatus === 'Connected' ? '#10b981' : '#94a3b8', fontSize: '0.9rem', fontWeight: 500 }}>
            {callStatus === 'Connected' ? formatDuration(duration) : callStatus}
          </p>
        </div>

        {/* Media Area */}
        <div style={{ 
          height: type === 'video' ? '400px' : '200px', 
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f172a'
        }}>
          {type === 'video' && !isVideoOff ? (
            <>
              {/* Simulated remote user avatar */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2.5rem', fontWeight: 700 }}>
                  {recipientAvatar}
                </div>
              </div>
              {/* Local Video Picture-in-Picture */}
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
              boxShadow: callStatus === 'Connecting...' ? '0 0 0 0 rgba(255,255,255,0.1)' : '0 0 0 20px rgba(16, 185, 129, 0.1)', 
              transition: 'all 1s ease-in-out', 
              animation: callStatus === 'Connecting...' ? 'pulse 2s infinite' : 'none' 
            }}>
              {recipientAvatar}
            </div>
          )}
          
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.2); }
              70% { box-shadow: 0 0 0 30px rgba(255, 255, 255, 0); }
              100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
            }
          `}} />
        </div>

        {/* Controls */}
        <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center', gap: '1.5rem', backgroundColor: '#1e293b' }}>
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

          <button 
            onClick={onEndCall}
            style={{ width: '56px', height: '56px', borderRadius: '50%', border: 'none', backgroundColor: '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', transform: 'rotate(135deg)' }}
          >
            <PhoneOff size={24} style={{ transform: 'rotate(-135deg)' }} />
          </button>
        </div>
      </div>
    </div>
  );
}

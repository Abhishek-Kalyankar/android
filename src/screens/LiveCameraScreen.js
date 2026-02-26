import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { RTCView, mediaDevices, RTCPeerConnection, RTCSessionDescription } from 'react-native-webrtc';
import theme from '../theme';

const SIGNALING_SERVER = 'wss://api.dgams.in/ws/signal/testroom1/';

const configuration = {
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
};

const LiveCameraScreen = () => {
  const [localStream, setLocalStream] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');
  const pc = useRef(null);
  const ws = useRef(null);

  useEffect(() => {
    const initWebRTC = async () => {
      pc.current = new RTCPeerConnection(configuration);

      // Handle remote tracks
      pc.current.onaddstream = event => {
        console.log('Remote stream added', event.stream);
      };

      // ICE candidate handling
      pc.current.onicecandidate = event => {
        if (event.candidate && ws.current) {
          ws.current.send(JSON.stringify({ type: 'ice-candidate', candidate: event.candidate }));
        }
      };

      // Get local camera
      const stream = await mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setLocalStream(stream);
      pc.current.addStream(stream);

      // Connect to WebSocket
      ws.current = new WebSocket(SIGNALING_SERVER);

      ws.current.onopen = () => {
        console.log('WebSocket connected');
        setConnectionStatus('Connected');
      };

      ws.current.onmessage = async e => {
        const data = JSON.parse(e.data);
        console.log('WS Message', data);

        if (data.type === 'offer') {
          await pc.current.setRemoteDescription(new RTCSessionDescription(data.offer));
          const answer = await pc.current.createAnswer();
          await pc.current.setLocalDescription(answer);
          ws.current.send(JSON.stringify({ type: 'answer', answer }));
        } else if (data.type === 'ice-candidate') {
          try {
            await pc.current.addIceCandidate(data.candidate);
          } catch (err) {
            console.error('ICE Candidate Error', err);
          }
        }
      };
    };

    initWebRTC();

    return () => {
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
      if (pc.current) pc.current.close();
      if (ws.current) ws.current.close();
    };
  }, []);

  return (
    <View style={styles.container}>
      {localStream ? (
        <RTCView
          streamURL={localStream.toURL()}
          style={styles.rtcView}
          objectFit="cover"
        />
      ) : (
        <Text style={styles.status}>Initializing Camera...</Text>
      )}
      <View style={styles.overlay}>
        <Text style={styles.status}>{connectionStatus}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  rtcView: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: theme.spacing.md,
    left: theme.spacing.md,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: theme.spacing.sm,
    borderRadius: 4,
  },
  status: {
    color: theme.colors.textPrimary,
    fontWeight: '600',
  },
});

export default LiveCameraScreen;

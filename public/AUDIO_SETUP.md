# Alert Sound Configuration

Add an alert sound file to the `public/` directory for audio notifications.

## Setup

1. Add your alert sound file as `public/alert-sound.mp3` (or .wav, .ogg)
2. The AlertBell component will automatically try to play it on security alerts

## Alternative: Remove Audio Alerts

If you don't want audio alerts, you can disable them by commenting out the audio code in `src/components/AlertBell.tsx`:

```typescript
useEffect(() => {
  if (hasSecurityConcern && isEnabled) {
    setIsAlertActive(true);
    // Comment out these lines to disable audio:
    // alertSound.play().catch(e => console.log('Audio play failed:', e));
    
    const timer = setTimeout(() => setIsAlertActive(false), 10000);
    return () => clearTimeout(timer);
  }
}, [analysis, isEnabled, hasSecurityConcern]);
```

## Supported Audio Formats

- MP3 (.mp3)
- WAV (.wav) 
- OGG (.ogg)
- M4A (.m4a)

## Browser Audio Policy

Modern browsers require user interaction before playing audio. The alert sound will only work after the user has interacted with the page (clicked, etc.).

export const DEVICE_MODE_KEY = 'jslingo-device-mode';
export const detectDeviceMode = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ? 'mobile' : 'pc';
export function getInitialDeviceMode() {
  const saved = localStorage.getItem(DEVICE_MODE_KEY);
  if (saved === 'mobile' || saved === 'pc') return saved;
  const detected = detectDeviceMode();
  localStorage.setItem(DEVICE_MODE_KEY, detected);
  return detected;
}

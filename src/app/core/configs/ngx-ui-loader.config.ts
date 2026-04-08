import { NgxUiLoaderConfig } from 'ngx-ui-loader';

const ngxUiLoaderConfig: NgxUiLoaderConfig = {
     // Background spinner settings - removed/disabled
  bgsColor: '',
  bgsOpacity: 0,
  bgsPosition: 'bottom-right',
  bgsSize: 0,
  // bgsType removed to prevent spinner

  // Foreground spinner settings - removed/disabled
  fgsColor: '',
  fgsPosition: 'center-center',
  fgsSize: 0,
  // fgsType removed to prevent spinner

  // Progress bar
  hasProgressBar: true,
  pbColor: '#1db5e7',
  pbDirection: 'ltr',
  pbThickness: 5,

  // Appearance
  overlayColor: 'rgba(0, 0, 0, 0)',
  blur: 0,
  delay: 600,
  fastFadeOut: true,
  gap: 24,
  overlayBorderRadius: '0',

  // Logo/text (optional)
  logoUrl: '',
  logoPosition: 'center-center',
  logoSize: 120,
  text: '',
  textColor: '#ffffff',
  textPosition: 'center-center',

  masterLoaderId: 'master',
  maxTime: -1,
  minTime: 0
}

export { ngxUiLoaderConfig };
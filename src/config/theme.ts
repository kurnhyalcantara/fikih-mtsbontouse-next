export const theme = {
  colors: {
    primary: {
      main: '#006f59',
      light: '#339f85',
      dark: '#004d3e',
    },
    secondary: {
      main: '#ffc107',
      light: '#ffd54f',
      dark: '#ff8f00',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.81)',
      secondary: 'rgba(0, 0, 0, 0.68)',
      disabled: 'rgba(0, 0, 0, 0.48)',
    },
    background: {
      default: '#ffffff',
      paper: '#f8f9fa',
    },
    border: '#e6e6e6',
  },
  fonts: {
    sans: [
      '-apple-system',
      'BlinkMacSystemFont',
      'Nunito',
      'Roboto',
      'Helvetica Neue',
      'Arial',
      'sans-serif',
    ].join(', '),
  },
} as const;

export type Theme = typeof theme;

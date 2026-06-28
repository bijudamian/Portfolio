import { render, screen } from '@testing-library/react';
import React from 'react';
import App from '../App';

// Mock all heavy components to test App composition without full rendering
vi.mock('../components/CustomCursor', () => ({ default: () => <div data-testid="cursor" /> }));
vi.mock('../components/BootLoader', () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
vi.mock('../components/NeonRoot', () => ({ default: () => <div data-testid="neon" /> }));
vi.mock('../components/HackerModeOverlay', () => ({ default: () => null }));
vi.mock('../components/HireMeOverlay', () => ({ default: () => null }));
vi.mock('../components/ScrollIndicator', () => ({ default: () => null }));
vi.mock('../components/LanguageSwitcher', () => ({ default: () => null }));

// Mock audio
vi.mock('../lib/audio', () => ({
  audio: {
    playHover: vi.fn(),
    playClick: vi.fn(),
    playSuccess: vi.fn(),
    toggleMute: vi.fn(() => true),
  },
}));

// Mock window.emailjs
beforeAll(() => {
  (window as any).emailjs = {
    init: vi.fn(),
    send: vi.fn(() => Promise.resolve()),
  };
});

describe('App Component', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(document.querySelector('main')).toBeTruthy();
  });

  it('renders the audio mute/unmute button', () => {
    render(<App />);
    const muteBtn = screen.getByLabelText(/unmute sounds/i);
    expect(muteBtn).toBeInTheDocument();
  });

  it('renders all main sections', () => {
    render(<App />);
    const main = document.querySelector('main');
    expect(main).toBeTruthy();
    expect(main!.children.length).toBeGreaterThan(0);
  });

  it('renders the contact section', () => {
    render(<App />);
    expect(document.querySelector('#contact')).toBeTruthy();
  });
});

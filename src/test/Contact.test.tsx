import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import Contact from '../components/Contact';
import { LanguageProvider } from '../contexts/LanguageContext';

// Mock audio module to avoid Web Audio API errors in jsdom
vi.mock('../lib/audio', () => ({
  audio: {
    playHover: vi.fn(),
    playClick: vi.fn(),
    playSuccess: vi.fn(),
    toggleMute: vi.fn(() => false),
  },
}));

// Wrapper with providers
const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <LanguageProvider>{children}</LanguageProvider>
);

// The actual placeholder values from the English translations
const PLACEHOLDER = {
  name: 'Guest',
  email: 'guest@network.local',
  msg: 'Initialize communication...',
};

describe('Contact Component', () => {
  let mockEmailjsSend: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    mockEmailjsSend = vi.fn(() => Promise.resolve());

    // Mock window.emailjs
    (window as any).emailjs = {
      init: vi.fn(),
      send: mockEmailjsSend,
    };
  });

  it('renders the contact form with all fields', () => {
    render(<Contact />, { wrapper: Wrapper });

    expect(screen.getByPlaceholderText(PLACEHOLDER.name)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(PLACEHOLDER.email)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(PLACEHOLDER.msg)).toBeInTheDocument();
  });

  it('renders social links', () => {
    render(<Contact />, { wrapper: Wrapper });

    const githubLink = screen.getByText('bijudamian').closest('a');
    expect(githubLink).toHaveAttribute('href', 'https://github.com/bijudamian');
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noreferrer');
  });

  it('initializes EmailJS with env var public key on mount', () => {
    render(<Contact />, { wrapper: Wrapper });

    expect((window as any).emailjs.init).toHaveBeenCalledWith({
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    });
  });

  it('prevents submission with empty required fields', async () => {
    render(<Contact />, { wrapper: Wrapper });

    const submitBtn = screen.getByRole('button');
    await userEvent.click(submitBtn);

    // emailjs.send should NOT have been called
    expect(mockEmailjsSend).not.toHaveBeenCalled();
  });

  it('submits form and calls emailjs.send with correct params', async () => {
    render(<Contact />, { wrapper: Wrapper });

    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.name), 'Test User');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.email), 'test@example.com');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.msg), 'Hello there!');

    await userEvent.click(screen.getByRole('button'));

    expect(mockEmailjsSend).toHaveBeenCalledWith(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: 'Test User',
        reply_to: 'test@example.com',
        subject: 'Job Opportunity',
        message: 'Hello there!',
      }
    );
  });

  it('shows success message after successful submission', async () => {
    render(<Contact />, { wrapper: Wrapper });

    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.name), 'Test User');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.email), 'test@example.com');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.msg), 'Hello!');

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      expect(screen.getByText(/message\.send\(\)/i)).toBeInTheDocument();
    });
  });

  it('shows error message on failed submission', async () => {
    mockEmailjsSend.mockRejectedValueOnce(new Error('Network error'));

    render(<Contact />, { wrapper: Wrapper });

    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.name), 'Test User');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.email), 'test@example.com');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.msg), 'Hello!');

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      const errorElements = screen.getAllByText(/message\.send\(\)/i);
      const errorEl = errorElements.find(el => el.closest('.text-red-500'));
      expect(errorEl).toBeTruthy();
    });
  });

  it('enforces max character limit on message field', () => {
    render(<Contact />, { wrapper: Wrapper });

    const messageInput = screen.getByPlaceholderText(PLACEHOLDER.msg);
    expect(messageInput).toHaveAttribute('maxLength', '500');
  });

  it('displays character counter for message field', async () => {
    render(<Contact />, { wrapper: Wrapper });

    expect(screen.getByText('0/500')).toBeInTheDocument();

    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.msg), 'Hello');

    expect(screen.getByText('5/500')).toBeInTheDocument();
  });

  it('clears form after successful submission', async () => {
    render(<Contact />, { wrapper: Wrapper });

    const nameInput = screen.getByPlaceholderText(PLACEHOLDER.name) as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText(PLACEHOLDER.email) as HTMLInputElement;
    const messageInput = screen.getByPlaceholderText(PLACEHOLDER.msg) as HTMLTextAreaElement;

    await userEvent.type(nameInput, 'Test User');
    await userEvent.type(emailInput, 'test@example.com');
    await userEvent.type(messageInput, 'Hello!');

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      expect(nameInput.value).toBe('');
      expect(emailInput.value).toBe('');
      expect(messageInput.value).toBe('');
    });
  });

  it('disables submit button while sending', async () => {
    // Make send hang to test disabled state
    mockEmailjsSend.mockReturnValueOnce(new Promise(() => {}));

    render(<Contact />, { wrapper: Wrapper });

    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.name), 'Test');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.email), 'test@test.com');
    await userEvent.type(screen.getByPlaceholderText(PLACEHOLDER.msg), 'Hi');

    const submitBtn = screen.getByRole('button');
    await userEvent.click(submitBtn);

    await waitFor(() => {
      expect(submitBtn).toBeDisabled();
    });
  });
});

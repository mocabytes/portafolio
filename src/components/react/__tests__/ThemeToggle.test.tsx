import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ThemeToggle from '../ThemeToggle';

describe('ThemeToggle', () => {
  it('renders the theme toggle button', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('toggles theme on click', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    
    // Mock localStorage
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    const setAttributeSpy = vi.spyOn(document.documentElement, 'setAttribute');
    
    fireEvent.click(button);
    
    expect(setItemSpy).toHaveBeenCalled();
    expect(setAttributeSpy).toHaveBeenCalled();
    
    setItemSpy.mockRestore();
    setAttributeSpy.mockRestore();
  });

  it('has correct aria-label', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label');
  });
});

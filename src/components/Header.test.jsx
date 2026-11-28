import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Header from './Header.jsx';

function setup() {
  render(<Header />);
  const button = screen.getByRole('button', { name: '菜单' });
  const nav = screen.getByRole('navigation', { name: '主导航' });
  return { button, nav };
}

describe('Header 菜单', () => {
  it('初始是收起的', () => {
    const { button, nav } = setup();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('is-open')).toBe(false);
  });

  it('点按钮展开', () => {
    const { button, nav } = setup();
    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('is-open')).toBe(true);
  });

  it('点导航链接后收起', () => {
    const { button, nav } = setup();
    fireEvent.click(button);
    fireEvent.click(screen.getByRole('link', { name: '关于' }));
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('is-open')).toBe(false);
  });

  it('按 Escape 收起', () => {
    const { button } = setup();
    fireEvent.click(button);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
});

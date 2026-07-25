import type { AriaRole, FocusableNode } from './types.js';

export type FocusEvent =
  | { type: 'focus'; node: FocusableNode }
  | { type: 'blur'; node: FocusableNode }
  | { type: 'activate'; node: FocusableNode }
  | { type: 'navigate'; direction: 'next' | 'prev' | 'up' | 'down' | 'left' | 'right' };

export type FocusListener = (event: FocusEvent) => void;

/**
 * Focus manager for keyboard/tab navigation in terminal UIs.
 * Supports Tab / Shift+Tab, arrow keys, Enter/Space activation, and links.
 */
export class FocusManager {
  private nodes: FocusableNode[] = [];
  private index = -1;
  private listeners = new Set<FocusListener>();

  get current(): FocusableNode | null {
    if (this.index < 0 || this.index >= this.nodes.length) return null;
    return this.nodes[this.index] ?? null;
  }

  get currentId(): string | null {
    return this.current?.id ?? null;
  }

  get size(): number {
    return this.nodes.length;
  }

  get focusables(): readonly FocusableNode[] {
    return this.nodes;
  }

  register(node: FocusableNode): void {
    const existing = this.nodes.findIndex((n) => n.id === node.id);
    if (existing >= 0) {
      this.nodes[existing] = node;
    } else {
      this.nodes.push(node);
    }
    if (this.index < 0 && !node.disabled) {
      this.index = this.nodes.length - 1;
      this.emit({ type: 'focus', node });
    }
  }

  unregister(id: string): void {
    const i = this.nodes.findIndex((n) => n.id === id);
    if (i < 0) return;
    const wasCurrent = i === this.index;
    const node = this.nodes[i]!;
    this.nodes.splice(i, 1);
    if (wasCurrent) {
      this.emit({ type: 'blur', node });
      if (this.nodes.length === 0) {
        this.index = -1;
      } else {
        this.index = Math.min(i, this.nodes.length - 1);
        this.focusAt(this.index);
      }
    } else if (i < this.index) {
      this.index -= 1;
    }
  }

  clear(): void {
    const prev = this.current;
    this.nodes = [];
    this.index = -1;
    if (prev) this.emit({ type: 'blur', node: prev });
  }

  focus(id: string): boolean {
    const i = this.nodes.findIndex((n) => n.id === id);
    if (i < 0) return false;
    if (this.nodes[i]?.disabled) return false;
    return this.focusAt(i);
  }

  focusFirst(): boolean {
    const i = this.nodes.findIndex((n) => !n.disabled);
    if (i < 0) return false;
    return this.focusAt(i);
  }

  focusLast(): boolean {
    for (let i = this.nodes.length - 1; i >= 0; i--) {
      if (!this.nodes[i]?.disabled) return this.focusAt(i);
    }
    return false;
  }

  next(): boolean {
    this.emit({ type: 'navigate', direction: 'next' });
    if (this.nodes.length === 0) return false;
    let i = this.index;
    for (let step = 0; step < this.nodes.length; step++) {
      i = (i + 1) % this.nodes.length;
      if (!this.nodes[i]?.disabled) return this.focusAt(i);
    }
    return false;
  }

  prev(): boolean {
    this.emit({ type: 'navigate', direction: 'prev' });
    if (this.nodes.length === 0) return false;
    let i = this.index < 0 ? 0 : this.index;
    for (let step = 0; step < this.nodes.length; step++) {
      i = (i - 1 + this.nodes.length) % this.nodes.length;
      if (!this.nodes[i]?.disabled) return this.focusAt(i);
    }
    return false;
  }

  activate(): boolean {
    const node = this.current;
    if (!node || node.disabled) return false;
    node.activate?.();
    this.emit({ type: 'activate', node });
    return true;
  }

  /**
   * Handle raw keyboard input for a11y navigation.
   * Returns true if the key was consumed.
   */
  handleKey(key: string, meta: { shift?: boolean; ctrl?: boolean; name?: string } = {}): boolean {
    const name = meta.name ?? key;

    if (name === 'tab' || key === '\t') {
      return meta.shift ? this.prev() : this.next();
    }
    if (name === 'return' || name === 'enter' || key === '\r' || key === '\n') {
      return this.activate();
    }
    if (name === 'space' || key === ' ') {
      const node = this.current;
      if (node && (node.role === 'button' || node.role === 'checkbox' || node.role === 'menuitem' || node.role === 'tab')) {
        return this.activate();
      }
    }
    if (name === 'down' || name === 'right') {
      this.emit({ type: 'navigate', direction: name === 'down' ? 'down' : 'right' });
      return this.next();
    }
    if (name === 'up' || name === 'left') {
      this.emit({ type: 'navigate', direction: name === 'up' ? 'up' : 'left' });
      return this.prev();
    }
    // Open link with 'o' when focused on a link
    if ((name === 'o' || key === 'o') && this.current?.role === 'link' && this.current.href) {
      return this.activate();
    }
    return false;
  }

  isFocused(id: string): boolean {
    return this.currentId === id;
  }

  subscribe(listener: FocusListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private focusAt(i: number): boolean {
    const next = this.nodes[i];
    if (!next || next.disabled) return false;
    const prev = this.current;
    if (prev && prev.id !== next.id) {
      this.emit({ type: 'blur', node: prev });
    }
    this.index = i;
    this.emit({ type: 'focus', node: next });
    return true;
  }

  private emit(event: FocusEvent): void {
    for (const l of this.listeners) l(event);
  }
}

let defaultFocus: FocusManager | null = null;

export function getFocusManager(): FocusManager {
  if (!defaultFocus) defaultFocus = new FocusManager();
  return defaultFocus;
}

export function createFocusManager(): FocusManager {
  return new FocusManager();
}

export function createFocusable(
  id: string,
  role: AriaRole,
  label: string,
  options: Partial<Pick<FocusableNode, 'disabled' | 'activate' | 'href'>> = {},
): FocusableNode {
  return { id, role, label, ...options };
}

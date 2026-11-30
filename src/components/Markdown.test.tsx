// @vitest-environment jsdom
import '../test/dom';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Inline } from './Inline';
import { Markdown } from './Markdown';

describe('Inline', () => {
  it('renders code, bold and italic', () => {
    const { container } = render(<p><Inline text="use `var` for **local** *only*" /></p>);
    expect(container.querySelector('code')?.textContent).toBe('var');
    expect(container.querySelector('strong')?.textContent).toBe('local');
    expect(container.querySelector('em')?.textContent).toBe('only');
  });
});

describe('Markdown', () => {
  it('renders paragraphs, lists and fenced code', () => {
    const text = 'Intro line\n\n- one\n- two\n\n1. first\n2. second\n\n```java\nint x = 1;\n  indented();\n```';
    const { container } = render(<Markdown text={text} />);
    expect(container.querySelector('p')?.textContent).toBe('Intro line');
    expect(container.querySelectorAll('ul li')).toHaveLength(2);
    expect(container.querySelectorAll('ol li')).toHaveLength(2);
    expect(container.querySelector('pre code')?.textContent).toBe('int x = 1;\n  indented();');
  });
});

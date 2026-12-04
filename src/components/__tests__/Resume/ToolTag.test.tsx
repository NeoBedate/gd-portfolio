import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ToolTag from '../../Experience/Tools/ToolTag';

describe('ToolTag', () => {
  it('renders the tool title', () => {
    const tool = { title: 'Python', competency: 5, category: ['Languages'] };

    render(<ToolTag data={tool} />);

    expect(screen.getByText('Python')).toBeInTheDocument();
  });

  it('applies large size class for competency 5', () => {
    const tool = { title: 'Python', competency: 5, category: ['Languages'] };

    render(<ToolTag data={tool} />);

    expect(document.querySelector('.tool-tag')).toHaveClass('tool-tag--lg');
  });

  it('applies medium size class for competency 4', () => {
    const tool = {
      title: 'JavaScript',
      competency: 4,
      category: ['Languages'],
    };

    render(<ToolTag data={tool} />);

    expect(document.querySelector('.tool-tag')).toHaveClass('tool-tag--md');
  });

  it('applies small size class for competency 3 or below', () => {
    const tool = { title: 'Ruby', competency: 3, category: ['Languages'] };

    render(<ToolTag data={tool} />);

    expect(document.querySelector('.tool-tag')).toHaveClass('tool-tag--sm');
  });

  it('leaves its colour to the stylesheet, the same for every category', () => {
    const tool = {
      title: 'Python',
      competency: 5,
      category: ['Languages', 'ML Engineering'],
    };

    render(<ToolTag data={tool} />);

    const tag = document.querySelector('.tool-tag') as HTMLElement;
    expect(tag.getAttribute('style')).toBeNull();
  });
});

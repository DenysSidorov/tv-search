import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { createShow } from '@/tests/fixtures.ts';
import { Poster } from './Poster';

const image = createShow().image;

describe('Poster', () => {
  it('shows a labelled placeholder when there is no image', () => {
    render(<Poster image={null} alt="Lost poster" />);

    expect(screen.getByRole('img', { name: 'Lost poster' })).toHaveTextContent('No image');
  });

  it('loads the small image by default', () => {
    const { container } = render(<Poster image={image} alt="Lost poster" />);

    expect(screen.getByRole('img', { name: 'Lost poster' })).toHaveAttribute('src', image?.medium);
    expect(container.querySelector('source')).toBeNull();
  });

  it('adds the large image for wide screens when asked to', () => {
    const { container } = render(<Poster image={image} alt="Lost poster" large />);

    expect(container.querySelector('source')).toHaveAttribute('srcset', image?.original);
  });
});

import { render, screen } from '@testing-library/react';
import Image from '../../../components/atoms/Image';

describe('Image', () => {
  it('renders the source and alternative text', () => {
    render(<Image src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" alt="Espada" />);

    const image = screen.getByRole('img', { name: 'Espada' });
    expect(image.getAttribute('src')).toContain('data:image/gif');
  });

  it('forwards class and dimension props', () => {
    render(
      <Image
        src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
        alt="Esmeralda"
        className="icon"
        width="24"
        height="24"
      />
    );

    const image = screen.getByRole('img', { name: 'Esmeralda' });
    expect(image.className).toBe('icon');
    expect(image.getAttribute('width')).toBe('24');
    expect(image.getAttribute('height')).toBe('24');
  });

  it('uses the supplied alt text for accessibility', () => {
    render(
      <Image
        src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
        alt="Pico de hierro"
      />
    );

    expect(screen.getByRole('img', { name: 'Pico de hierro' })).toBeTruthy();
  });
});

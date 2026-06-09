import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TurtleRocket Time Twister heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /TurtleRocket Time Twister/i });
  expect(heading).toBeInTheDocument();
});

test('renders app container with correct class', () => {
  const { container } = render(<App />);
  const appContainer = container.querySelector('.app-container');
  expect(appContainer).toBeInTheDocument();
});

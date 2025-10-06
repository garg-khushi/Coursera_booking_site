import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

test('form validates input', () => {
  render(<BookingForm />);
  fireEvent.click(screen.getByText(/Book with Love/i));
  expect(screen.getByText(/Please enter your name!/)).toBeInTheDocument();
});

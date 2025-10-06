import React, { useState } from 'react';
import styled from 'styled-components';
import { FaHeart, FaCheckCircle } from 'react-icons/fa';

const FormCard = styled.form`
  background: #fffafa;
  border-radius: 24px;
  max-width: 430px;
  margin: 30px auto;
  padding: 36px 36px 30px 36px;
  box-shadow: 0 8px 32px #ffc3a0a0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Input = styled.input`
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ffb6c1;
  font-size: 16px;
  margin-bottom: 8px;
  outline: pink solid 2px;
  &:focus {
    background: #ffe4fa;
  }
`;

const Button = styled.button`
  background: linear-gradient(90deg, #ffb6c1 0%, #f8bbd0 100%);
  color: #fff;
  font-size: 18px;
  font-family: 'Comic Neue', cursive;
  border: none;
  border-radius: 12px;
  padding: 12px;
  margin-top: 8px;
  cursor: pointer;
  box-shadow: 0 2px 8px #ffd1dc90;
  transition: transform 0.1s;
  &:hover {
    transform: scale(1.05);
    background: linear-gradient(90deg, #f06292 0%, #ffb6c1 100%);
  }
`;

const ErrorMsg = styled.span`
  color: #d32f2f;
  font-size: 15px;
`;

const SuccessMsg = styled.div`
  color: #43a047;
  font-weight: bold;
  margin-top: 12px;
  display: flex;
  align-items: center;
  font-size: 18px;
  gap: 8px;
`;

function BookingForm() {
  const [form, setForm] = useState({ name: '', date: '', people: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const validate = () => {
    if (!form.name) return "Please enter your name!";
    if (!form.date) return "Pick a date, sweetie!";
    if (!form.people) return "How many hearts at your table?";
    if (isNaN(form.people) || Number(form.people) <= 0) return "People must be a positive number!";
    return null;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); setSuccess(false); }
    else {
      setError('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      setForm({ name: '', date: '', people: '' });
    }
  };

  return (
    <FormCard onSubmit={handleSubmit} aria-label="Booking Form" role="form">
      <label htmlFor="name">💖 Name</label>
      <Input
        id="name"
        name="name"
        placeholder="Your cute name"
        autoComplete="off"
        value={form.name}
        onChange={e => setForm({...form, name: e.target.value})}
        aria-required="true"
      />
      <label htmlFor="date">🗓 Date</label>
      <Input
        id="date"
        type="date"
        name="date"
        value={form.date}
        onChange={e => setForm({...form, date: e.target.value})}
        aria-required="true"
      />
      <label htmlFor="people">👭 No. of People</label>
      <Input
        id="people"
        name="people"
        type="number"
        min="1"
        placeholder="How many are you?"
        value={form.people}
        onChange={e => setForm({...form, people: e.target.value})}
        aria-required="true"
      />
      {error && <ErrorMsg><FaHeart /> {error}</ErrorMsg>}
      <Button type="submit">Book with Love 💖</Button>
      {success && <SuccessMsg><FaCheckCircle /> Table booked! See you soon ✨</SuccessMsg>}
    </FormCard>
  );
}

export default BookingForm;

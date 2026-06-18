import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from '../../context/AppContext.jsx';
import Calculator from './Calculator.jsx';

function renderCalculator() {
  return render(
    <BrowserRouter>
      <AppProvider>
        <Calculator />
      </AppProvider>
    </BrowserRouter>
  );
}

describe('Calculator', () => {
  it('renders section title', () => {
    renderCalculator();
    expect(screen.getByText(/Рассчитай/)).toBeInTheDocument();
  });

  it('shows monthly payment label', () => {
    renderCalculator();
    expect(screen.getAllByText('Ежемесячный платёж').length).toBeGreaterThan(0);
  });

  it('shows all term options', () => {
    renderCalculator();
    expect(screen.getAllByText(/12 мес/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/84 мес/).length).toBeGreaterThan(0);
  });

  it('changes term on button click', () => {
    renderCalculator();
    const btns = screen.getAllByText('60 мес');
    fireEvent.click(btns[0]);
    expect(btns[0].className).toMatch(/active/);
  });

  it('displays loan details', () => {
    renderCalculator();
    expect(screen.getAllByText('Сумма кредита').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Переплата').length).toBeGreaterThan(0);
  });

  it('has submit button', () => {
    renderCalculator();
    expect(screen.getAllByText('Оформить заявку').length).toBeGreaterThan(0);
  });
});

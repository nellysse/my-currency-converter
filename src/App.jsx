import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('KGS');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currencies = ["AED", "AFN", "AUD", "BDT", "BHD", "BND", "BTN", "CAD", "CNY", "EUR", "GBP", "HKD", "IDR", "ILS", "INR", "IQD", "IRR", "JOD", "JPY", "KGS", "KHR", "KRW", "KWD", "KZT", "LAK", "LBP", "LKR", "MMK", "MNT", "MVR", "MYR", "NPR", "OMR", "PHP", "PKR", "QAR", "RUB", "SAR", "SGD", "SYP", "TJS", "TMT", "THB", "TRY", "TWD", "USD", "UZS", "VND", "YER", "ZAR"];

  async function convertCurrency() {
    if (!amount || amount <= 0) {
      setError('Введите сумму, пожалуйста.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      let response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
      if (!response.ok) throw new Error('Oops API ERROR');
      let data = await response.json();
      let rate = data.rates[toCurrency];
      let converted = (amount * rate).toFixed(2);
      
      setResult({
        amount: converted,
        text: `${amount} ${fromCurrency} = ${converted} ${toCurrency}`
      });
    } catch (err) {
      setError('we have some troubles. Try again later.');
    } finally {
      setLoading(false);
    }
  }

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  useEffect(() => {
    convertCurrency();
  }, []);

  return (
    <div className="container">
      <h1>💱 Currency Converter</h1>
      <p className="subtitle">Convert currency in real-time</p>

      <div className="input-group">
        <label>Amount</label>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && convertCurrency()}
        />
      </div>

      <div className="currency-row">
        <div className="input-group">
          <label>From</label>
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
            {currencies.map(cur => <option key={cur} value={cur}>{cur}</option>)}
          </select>
        </div>

        <button className="swap-btn" onClick={swapCurrencies}>⇄</button>

        <div className="input-group">
          <label>To</label>
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            {currencies.map(cur => <option key={cur} value={cur}>{cur}</option>)}
          </select>
        </div>
      </div>

      <button className="convert-btn" onClick={convertCurrency}>Convert</button>

      {loading && <div className="loading" style={{display: 'block'}}>Converting...</div>}
      {error && <div className="error" style={{display: 'block'}}>{error}</div>}

      {result && !loading && (
        <div className="result show">
          <div className="result-amount">{result.amount} {toCurrency}</div>
          <div className="result-text">{result.text}</div>
        </div>
      )}
    </div>
  )
}

export default App
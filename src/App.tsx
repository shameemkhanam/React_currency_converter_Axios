
import { useState } from 'react'
import './App.css'
import { currencyConverter } from './API/postApi';

//  e114a5647583c4e9a1b61bd0
//https://v6.exchangerate-api.com/v6/e114a5647583c4e9a1b61bd0/latest/USD

function App() {

  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleConvertCurrency = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await currencyConverter(fromCurrency, toCurrency, amount);
      const {conversion_result} = res.data;
      // console.log(data);
      setConvertedAmount(conversion_result);
      setLoading(false);


    } catch (error) {
      setError('error in fetching')
      console.error(error);
    }
  }

  return (
    <>
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 px-4">
        <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md space-y-6">
          <h1 className="text-3xl font-bold text-center text-indigo-700">Currency Converter</h1>
          <hr className="border-gray-300" />

          <div className="space-y-1">
            <label htmlFor="currency_amount" className="block text-sm font-medium text-gray-700">
              Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              id="currency_amount"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter amount"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">From</label>
            <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="INR">INR</option>
              <option value="GBP">GBP</option>
              <option value="AUD">AUD</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">To</label>
            <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="INR">INR</option>
              <option value="GBP">GBP</option>
              <option value="AUD">AUD</option>
            </select>
          </div>

          <button disabled={loading || amount <= 0} onClick={handleConvertCurrency}
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            {loading ? 'Converting' : 'Convert'}
          </button>

          <hr />
        {
          convertedAmount && (
            <div className='text-center text-2xl'>
              <h2>
                {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
              </h2>
            </div>
          )
        }

        {
          error && <p>{error}</p>
        }
        </div>
        
      </section>
    </>
  )
}

export default App

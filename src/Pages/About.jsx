import { useState } from "react";
import countryFacts from "../Api/countryData.json";

export const About = () => {
  // ================= Currency Converter Logic =================
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("DZD");
  const [toCurrency, setToCurrency] = useState("BRL");
  const [result, setResult] = useState("");

  const rates = {
    DZD: 0.0074,
    BRL: 0.20,
    INR: 0.012,
    USD: 1,
    EUR: 1.08,
  };

  const handleConvert = () => {
    if (!amount) return;
    const usd = amount * rates[fromCurrency];
    const converted = usd / rates[toCurrency];
    setResult(converted.toFixed(2));
  };
  // ============================================================

  return (
    <section className="section-about container">
      <img
        src="/images/image.png"
        alt="travel image"
        className="about-banner-image"
      />

      <h2 className="container-title">
        Here are the Interesting Facts
        <br /> We're proud of
      </h2>

      {/* ================= Country Facts Cards ================= */}
      <div className="gradient-cards">
        {countryFacts.map((country) => {
          const {
            id,
            countryName,
            capital,
            population,
            interestingFact,
            currency,
            language,
          } = country;

          return (
            <div className="card" key={id}>
              <div className="container-card bg-green-box">
                <p className="card-title">{countryName}</p>

                <p>
                  <span className="card-description">Capital:</span> {capital}
                </p>

                <p>
                  <span className="card-description">Population:</span>{" "}
                  {population}
                </p>

                <p>
                  <span className="card-description">Interesting Fact:</span>{" "}
                  {interestingFact}
                </p>

                <p>
                  <span className="card-description">Currency:</span> {currency}
                </p>

                <p>
                  <span className="card-description">Language:</span> {language}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= Currency Converter Section ================= */}
      <div className="currency-ui-section">
        <div className="currency-card-ui">
          <span className="contact-link">Contact</span>

          <h2 className="currency-title">
            Currency <br /> Converter
          </h2>

          <label>From</label>
          <select onChange={(e) => setFromCurrency(e.target.value)}>
            <option value="DZD">Algeria (DZD)</option>
            <option value="INR">India (INR)</option>
            <option value="USD">USA (USD)</option>
            <option value="EUR">Europe (EUR)</option>
          </select>

          <label>To</label>
          <select onChange={(e) => setToCurrency(e.target.value)}>
            <option value="BRL">Brazil (BRL)</option>
            <option value="USD">USA (USD)</option>
            <option value="INR">India (INR)</option>
          </select>

          <span className="currency-code">{fromCurrency}</span>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button className="convert-btn" onClick={handleConvert}>
            Convert
          </button>

          <div className="result-box">
            <span>Result</span>
            <span className="currency-code">{toCurrency}</span>
            <input
              type="text"
              value={result}
              placeholder="Converted Amount"
              readOnly
            />
          </div>
        </div>
      </div>
      {/* ============================================================ */}
    </section>
  );
};

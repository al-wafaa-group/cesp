"use client";

const options = [
  "High Bay Light",
  "Flood Light",
  "Explosion-Proof Light",
  "Sports / Stadium Light",
  "Car Parking / Street Light",
  "Office Light",
  "Lighting Design",
  "New Construction Lighting",
  "Lighting Retrofit",
];

// As supplied, this form does not send anything yet.
export function QuoteForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input placeholder="Name" aria-label="Name" />
      <input placeholder="Company" aria-label="Company" />
      <input placeholder="Phone" aria-label="Phone" type="tel" />
      <input placeholder="Email" aria-label="Email" type="email" />
      <select id="quote-interest" className="full" aria-label="Product or service">
        <option value="">Product or service</option>
        {options.map((option) => (
          // Values match the names used by the service rows.
          <option key={option} value={option.startsWith("Lighting") || option.startsWith("New") ? option[0] + option.slice(1).toLowerCase() : option}>
            {option}
          </option>
        ))}
      </select>
      <textarea className="full" rows={3} placeholder="Your site and requirement" aria-label="Message" />
      <button className="btn full" type="submit">
        <span className="quote-send-icon">
          Send enquiry{" "}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="m22 2-7 20-4-9-9-4 20-7Z" />
            <path d="M22 2 11 13" />
          </svg>
        </span>
      </button>
    </form>
  );
}

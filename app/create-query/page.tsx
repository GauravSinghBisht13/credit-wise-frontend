"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { apiRequest } from "../lib/api";

const initialForm = {
  applicant_name: "",
  Applicant_Income: "",
  Coapplicant_Income: "",
  Employment_Status: "Salaried",
  Age: "",
  Marital_Status: "Married",
  Dependents: "",
  Credit_Score: "",
  Existing_Loans: "",
  DTI_Ratio: "",
  Savings: "",
  Collateral_Value: "",
  Loan_Amount: "",
  Loan_Term: "36",
  Loan_Purpose: "Personal",
  Property_Area: "Urban",
  Education_Level: "Graduate",
  Gender: "Male",
  Employer_Category: "Private",
};

export default function CreateQueryPage() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  function updateField(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    const numericFields = [
      "Applicant_Income",
      "Coapplicant_Income",
      "Age",
      "Dependents",
      "Credit_Score",
      "Existing_Loans",
      "DTI_Ratio",
      "Savings",
      "Collateral_Value",
      "Loan_Amount",
      "Loan_Term",
    ];

    const payload = Object.fromEntries(
      Object.entries(form).map(([key, value]) =>
        numericFields.includes(key) ? [key, Number(value)] : [key, value],
      ),
    );

    try {
      await apiRequest("/applications", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setForm(initialForm);
      setMessage("Application submitted and added to New Queries.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to submit application.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="page-card form-card">
      <p className="eyebrow">New request</p>
      <h1>Create Query</h1>
      <p className="page-card__copy">
        Enter the applicant details to generate a prediction.
      </p>

      <form className="application-form" onSubmit={submitApplication}>
        <div className="form-grid">
          <label>
            Applicant name
            <input
              name="applicant_name"
              value={form.applicant_name}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Applicant income
            <input name="Applicant_Income" type="number" min="0" value={form.Applicant_Income} onChange={updateField} required />
          </label>

          <label>
            Coapplicant income
            <input name="Coapplicant_Income" type="number" min="0" value={form.Coapplicant_Income} onChange={updateField} required />
          </label>

          <label>
            Employment status
            <select name="Employment_Status" value={form.Employment_Status} onChange={updateField}>
              <option>Salaried</option>
              <option>Self-employed</option>
              <option>Unemployed</option>
            </select>
          </label>

          <label>
            Age
            <input name="Age" type="number" min="18" value={form.Age} onChange={updateField} required />
          </label>

          <label>
            Marital status
            <select name="Marital_Status" value={form.Marital_Status} onChange={updateField}>
              <option>Married</option>
              <option>Single</option>
            </select>
          </label>

          <label>
            Dependents
            <input name="Dependents" type="number" min="0" value={form.Dependents} onChange={updateField} required />
          </label>

          <label>
            Credit score
            <input name="Credit_Score" type="number" min="300" max="850" value={form.Credit_Score} onChange={updateField} required />
          </label>

          <label>
            Existing loans
            <input name="Existing_Loans" type="number" min="0" value={form.Existing_Loans} onChange={updateField} required />
          </label>

          <label>
            DTI ratio
            <input name="DTI_Ratio" type="number" step="0.01" min="0" max="1" value={form.DTI_Ratio} onChange={updateField} required />
          </label>

          <label>
            Savings
            <input name="Savings" type="number" min="0" value={form.Savings} onChange={updateField} required />
          </label>

          <label>
            Collateral value
            <input name="Collateral_Value" type="number" min="0" value={form.Collateral_Value} onChange={updateField} required />
          </label>

          <label>
            Loan amount
            <input name="Loan_Amount" type="number" min="1" value={form.Loan_Amount} onChange={updateField} required />
          </label>

          <label>
            Loan term (months)
            <select name="Loan_Term" value={form.Loan_Term} onChange={updateField}>
              <option value="12">12</option>
              <option value="24">24</option>
              <option value="36">36</option>
              <option value="48">48</option>
              <option value="60">60</option>
              <option value="72">72</option>
              <option value="84">84</option>
            </select>
          </label>

          <label>
            Loan purpose
            <select name="Loan_Purpose" value={form.Loan_Purpose} onChange={updateField}>
              <option>Personal</option>
              <option>Business</option>
              <option>Car</option>
              <option>Home</option>
              <option>Education</option>
            </select>
          </label>

          <label>
            Property area
            <select name="Property_Area" value={form.Property_Area} onChange={updateField}>
              <option>Urban</option>
              <option>Semiurban</option>
              <option>Rural</option>
            </select>
          </label>

          <label>
            Education level
            <select name="Education_Level" value={form.Education_Level} onChange={updateField}>
              <option>Graduate</option>
              <option>Not Graduate</option>
            </select>
          </label>

          <label>
            Gender
            <select name="Gender" value={form.Gender} onChange={updateField}>
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>

          <label>
            Employer category
            <select name="Employer_Category" value={form.Employer_Category} onChange={updateField}>
              <option>Private</option>
              <option>Government</option>
              <option>Unemployed</option>
            </select>
          </label>
        </div>

        {message && <p className="form-message">{message}</p>}

        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </section>
  );
}

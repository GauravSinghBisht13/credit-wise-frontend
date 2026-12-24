"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";

type Application = {
  id: number;
  applicant_name: string;
  age: number;
  gender: string;
  loan_amount: number;
  loan_purpose: string;
  credit_score: number;
  predicted_label: string;
  prediction_probability: number | null;
  final_status: "Approved" | "Rejected";
  created_at: string;
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadApplications() {
      try {
        const [approved, rejected] = await Promise.all([
          apiRequest<Application[]>("/applications?status=Approved"),
          apiRequest<Application[]>("/applications?status=Rejected"),
        ]);
        setApplications(
          [...approved, ...rejected].sort((a, b) =>
            b.created_at.localeCompare(a.created_at),
          ),
        );
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load applications.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadApplications();
  }, []);

  return (
    <section className="page-card">
      <p className="eyebrow">Loan processing</p>
      <h1>Applications</h1>
      <p className="page-card__copy">
        Approved and rejected loan applications.
      </p>

      {loading && <p className="table-state">Loading applications...</p>}
      {error && <p className="form-message error-message">{error}</p>}

      {!loading && !error && applications.length === 0 && (
        <p className="table-state">No reviewed applications yet.</p>
      )}

      {applications.length > 0 && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Loan amount</th>
                <th>Purpose</th>
                <th>Credit score</th>
                <th>ML prediction</th>
                <th>Final status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => (
                <tr key={application.id}>
                  <td>{application.applicant_name}</td>
                  <td>{application.age}</td>
                  <td>{application.gender}</td>
                  <td>{application.loan_amount.toLocaleString()}</td>
                  <td>{application.loan_purpose}</td>
                  <td>{application.credit_score}</td>
                  <td>{application.predicted_label}</td>
                  <td>
                    <span
                      className={`status-badge status-badge--${application.final_status.toLowerCase()}`}
                    >
                      {application.final_status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

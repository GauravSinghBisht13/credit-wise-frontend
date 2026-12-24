"use client";

import { useCallback, useEffect, useState } from "react";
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
};

export default function NewQueriesPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadQueries = useCallback(async () => {
    setLoading(true);
    try {
      setApplications(
        await apiRequest<Application[]>("/applications?status=Pending"),
      );
      setError("");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load new queries.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQueries();
  }, [loadQueries]);

  async function reviewApplication(
    applicationId: number,
    status: "Approved" | "Rejected",
  ) {
    try {
      await apiRequest(`/applications/${applicationId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await loadQueries();
    } catch (reviewError) {
      setError(
        reviewError instanceof Error
          ? reviewError.message
          : "Unable to update application.",
      );
    }
  }

  return (
    <section className="page-card">
      <p className="eyebrow">Inbox</p>
      <h1>New Queries</h1>
      <p className="page-card__copy">
        Review model predictions and make the final decision.
      </p>

      {loading && <p className="table-state">Loading new queries...</p>}
      {error && <p className="form-message error-message">{error}</p>}

      {!loading && !error && applications.length === 0 && (
        <p className="table-state">No pending applications.</p>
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
                <th>Actions</th>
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
                  <td>
                    <span
                      className={`prediction ${
                        application.predicted_label
                          .toLowerCase()
                          .startsWith("no")
                          ? "prediction--rejected"
                          : "prediction--approved"
                      }`}
                    >
                      {application.predicted_label}
                      {application.prediction_probability !== null &&
                        ` · ${Math.round(application.prediction_probability * 100)}%`}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="approve-button"
                        type="button"
                        onClick={() =>
                          reviewApplication(application.id, "Approved")
                        }
                      >
                        Approve
                      </button>
                      <button
                        className="reject-button"
                        type="button"
                        onClick={() =>
                          reviewApplication(application.id, "Rejected")
                        }
                      >
                        Reject
                      </button>
                    </div>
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

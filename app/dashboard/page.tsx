"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";

type DashboardMetrics = {
  total_applications: number;
  new_queries: number;
  approved: number;
  rejected: number;
};

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    total_applications: 0,
    new_queries: 0,
    approved: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        setMetrics(await apiRequest<DashboardMetrics>("/dashboard"));
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load dashboard.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const reviewed = metrics.approved + metrics.rejected;
  const approvalPercent =
    reviewed === 0 ? 0 : Math.round((metrics.approved / reviewed) * 100);
  const rejectionPercent =
    reviewed === 0 ? 0 : 100 - approvalPercent;

  return (
    <section>
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Dashboard</h1>
        </div>
      </div>

      {loading && <p className="table-state">Loading dashboard...</p>}
      {error && <p className="form-message error-message">{error}</p>}

      {!loading && (
        <>
          <div className="metrics-grid">
            <article className="metric-card">
              <span>Total applications</span>
              <strong>{metrics.total_applications}</strong>
            </article>
            <article className="metric-card">
              <span>New queries</span>
              <strong>{metrics.new_queries}</strong>
            </article>
            <article className="metric-card">
              <span>Approved</span>
              <strong>{metrics.approved}</strong>
            </article>
            <article className="metric-card">
              <span>Rejected</span>
              <strong>{metrics.rejected}</strong>
            </article>
          </div>

          <div className="dashboard-grid">
            <article className="chart-card">
              <h2>Approval status</h2>
              <p>Reviewed applications</p>
              <div className="chart-layout">
                <div
                  className="pie-chart"
                  style={{
                    background:
                      reviewed === 0
                        ? "#e8ecea"
                        : `conic-gradient(#1f8f5f 0 ${approvalPercent}%, #d46a5a ${approvalPercent}% 100%)`,
                  }}
                  role="img"
                  aria-label={`${approvalPercent}% approved and ${rejectionPercent}% rejected`}
                >
                  <span>{reviewed === 0 ? "-" : `${approvalPercent}%`}</span>
                </div>

                <div className="chart-legend">
                  <div>
                    <span className="legend-dot legend-dot--approved" />
                    <span>Approved</span>
                    <strong>{metrics.approved}</strong>
                  </div>
                  <div>
                    <span className="legend-dot legend-dot--rejected" />
                    <span>Rejected</span>
                    <strong>{metrics.rejected}</strong>
                  </div>
                </div>
              </div>
            </article>

            <article className="chart-card">
              <h2>Application queue</h2>
              <p>Current processing status</p>
              <div className="queue-bars">
                <div>
                  <span>New queries</span>
                  <strong>{metrics.new_queries}</strong>
                </div>
                <div className="queue-track">
                  <span
                    style={{
                      width:
                        metrics.total_applications === 0
                          ? "0%"
                          : `${(metrics.new_queries / metrics.total_applications) * 100}%`,
                    }}
                  />
                </div>

                <div>
                  <span>Final decisions</span>
                  <strong>{reviewed}</strong>
                </div>
                <div className="queue-track">
                  <span
                    className="queue-track--reviewed"
                    style={{
                      width:
                        metrics.total_applications === 0
                          ? "0%"
                          : `${(reviewed / metrics.total_applications) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </article>
          </div>
        </>
      )}
    </section>
  );
}

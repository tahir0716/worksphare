'use client';

import { useEffect, useState } from 'react';

type JobRow = {
  id: string;
  title: string;
  type?: string;
  budget_display?: string;
  is_published?: boolean;
  created_at?: string;
};

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<JobRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadJobs = () => {
    setLoading(true);
    fetch('/api/admin/opportunities')
      .then((res) => res.json())
      .then((data) => setJobs(data.jobs || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const togglePublish = async (job: JobRow) => {
    const res = await fetch('/api/admin/opportunities', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobId: job.id, is_published: job.is_published === false ? true : false }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || 'Update failed');
      return;
    }
    setMessage('Listing updated');
    loadJobs();
  };

  const removeJob = async (jobId: string) => {
    if (!confirm('Delete this listing permanently?')) return;
    const res = await fetch(`/api/admin/opportunities?id=${jobId}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || 'Delete failed');
      return;
    }
    setMessage('Listing deleted');
    loadJobs();
  };

  return (
    <div>
      <h1>Jobs & Opportunities</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        Moderate marketplace listings posted by employers and professionals.
      </p>
      {message && <div className="admin-success" style={{ marginBottom: '12px' }}>{message}</div>}

      {loading ? (
        <p>Loading listings...</p>
      ) : (
        <div className="admin-table-wrap card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Budget</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '24px' }}>No listings found</td></tr>
              ) : jobs.map((job) => (
                <tr key={job.id}>
                  <td>{job.title}</td>
                  <td>{job.type || '—'}</td>
                  <td>{job.budget_display || '—'}</td>
                  <td>{job.is_published === false ? 'Unpublished' : 'Published'}</td>
                  <td style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-secondary" style={{ height: '34px', fontSize: '13px' }} onClick={() => togglePublish(job)}>
                      {job.is_published === false ? 'Publish' : 'Unpublish'}
                    </button>
                    <button type="button" className="btn btn-destructive" style={{ height: '34px', fontSize: '13px' }} onClick={() => removeJob(job.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

'use client';

const mockQueue = [
  { id: '1', name: 'Sarah Miller', type: 'Identity', submitted: '2 hours ago', status: 'pending' },
  { id: '2', name: 'David Chen', type: 'Skills', submitted: 'Yesterday', status: 'pending' },
  { id: '3', name: 'Alex Thompson', type: 'Employer KYC', submitted: 'Monday', status: 'review' },
];

export default function AdminVerificationPage() {
  return (
    <div>
      <h1>Verification Queue</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        Review identity and credential verification requests from users.
      </p>

      <div className="admin-table-wrap card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Type</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockQueue.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>{item.submitted}</td>
                <td><span className="admin-badge">{item.status}</span></td>
                <td style={{ display: 'flex', gap: '8px' }}>
                  <button type="button" className="btn btn-primary" style={{ height: '34px', fontSize: '13px' }}>Approve</button>
                  <button type="button" className="btn btn-secondary" style={{ height: '34px', fontSize: '13px' }}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

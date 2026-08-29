import { createClient } from '@/lib/supabase/server'

export default async function JobsPage() {
  const supabase = await createClient()
  const { data: opportunities } = await supabase
    .from('opportunities')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="page-padding page-shell">
      <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 'bold', marginBottom: '8px' }}>
        Opportunities
      </h1>
      <p style={{ color: '#6B7280', marginBottom: '32px' }}>
        {opportunities?.length || 0} opportunities available
      </p>
      <div style={{ display: 'grid', gap: '16px' }}>
        {opportunities?.map((job) => (
          <div key={job.id} style={{
            background: 'white',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: 'clamp(1rem, 3vw, 1.5rem)',
          }}>
            <div className="job-card-row">
              <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                <h2 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: '600', color: '#1A1A2E', marginBottom: '8px' }}>
                  {job.title}
                </h2>
                <p style={{ color: '#6B7280', marginBottom: '12px' }}>{job.description}</p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <span style={{ background: '#F0F9FF', color: '#0D4C7A', padding: '4px 12px', borderRadius: '20px', fontSize: '14px' }}>
                    {job.type?.replace('_', ' ')}
                  </span>
                  <span style={{ background: '#F0FDF4', color: '#00A878', padding: '4px 12px', borderRadius: '20px', fontSize: '14px' }}>
                    {job.location}
                  </span>
                  {job.is_remote && (
                    <span style={{ background: '#FFF7ED', color: '#F59E0B', padding: '4px 12px', borderRadius: '20px', fontSize: '14px' }}>
                      Remote
                    </span>
                  )}
                </div>
              </div>
              <div className="job-card-actions">
                <a href={`/jobs/${job.slug}`} style={{
                  background: '#0D4C7A',
                  color: 'white',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '500',
                  display: 'inline-block',
                }}>
                  View Details
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

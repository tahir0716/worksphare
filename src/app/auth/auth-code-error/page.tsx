export default function AuthCodeError() {
  return (
    <div style={{textAlign:'center', padding:'50px'}}>
      <h1>Verification Failed</h1>
      <p>The link may have expired. Please try signing up again.</p>
      <a href="/register">Back to Register</a>
    </div>
  )
}
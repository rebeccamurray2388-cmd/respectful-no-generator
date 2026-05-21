import { useState } from 'react';

export default function Home() {
  const [scenario, setScenario] = useState('screened');
  const [whatStoodOut, setWhatStoodOut] = useState('');
  const [why, setWhy] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [error, setError] = useState('');

  const scenarioDescriptions = {
    screened: 'Screened out but something stood out',
    madeItFar: 'Made it far but didn\'t convert',
    roleGap: 'Strong background, wrong specialty',
    stageMismatch: 'Right person, wrong growth stage',
    closeCall: 'Close call (keep in touch)'
  };

  const generateEmail = async () => {
    setError('');
    if (!whatStoodOut.trim() || !why.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          scenario,
          whatStoodOut,
          why,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Failed to generate email');
        return;
      }

      setGeneratedEmail(data.email);
    } catch (err) {
      setError('Error generating email. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedEmail);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9f8f5', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 600, margin: '0 0 0.5rem', color: '#2c2c2a' }}>
            The Respectful No
          </h1>
          <p style={{ fontSize: '16px', color: '#888780', margin: 0 }}>
            Generate rejection emails that build goodwill
          </p>
        </div>

        <div style={{ background: 'white', border: '0.5px solid #d3d1c7', borderRadius: '12px', padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '0.5rem', color: '#2c2c2a' }}>
              What's the situation?
            </label>
            <select
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '0.5px solid #d3d1c7',
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            >
              <option value="screened">Screened out (but something stood out)</option>
              <option value="madeItFar">Made it far, didn't convert</option>
              <option value="roleGap">Strong background, wrong specialty</option>
              <option value="stageMismatch">Right person, wrong growth stage</option>
              <option value="closeCall">Close call (keep in touch)</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '0.5rem', color: '#2c2c2a' }}>
              What stood out about them?
            </label>
            <textarea
              value={whatStoodOut}
              onChange={(e) => setWhatStoodOut(e.target.value)}
              placeholder="e.g., 'Their experience scaling teams,' 'Their clarity on strategy'"
              style={{
                width: '100%',
                padding: '10px',
                border: '0.5px solid #d3d1c7',
                borderRadius: '8px',
                fontSize: '14px',
                minHeight: '80px',
                fontFamily: 'inherit',
                resize: 'vertical',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '0.5rem', color: '#2c2c2a' }}>
              Why didn't they move forward?
            </label>
            <textarea
              value={why}
              onChange={(e) => setWhy(e.target.value)}
              placeholder="e.g., 'Another candidate had more SaaS experience,' 'We needed someone earlier in their career'"
              style={{
                width: '100%',
                padding: '10px',
                border: '0.5px solid #d3d1c7',
                borderRadius: '8px',
                fontSize: '14px',
                minHeight: '80px',
                fontFamily: 'inherit',
                resize: 'vertical',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {error && (
            <div style={{
              background: '#fcebeb',
              border: '0.5px solid #f7c1c1',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '1rem',
              fontSize: '14px',
              color: '#a32d2d',
            }}>
              {error}
            </div>
          )}

          <button
            onClick={generateEmail}
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              background: loading ? '#f1efe8' : '#6B8E6F',
              color: loading ? '#888780' : 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => !loading && (e.target.style.background = '#5a7a5e')}
            onMouseLeave={(e) => !loading && (e.target.style.background = '#6B8E6F')}
          >
            {loading ? 'Generating...' : 'Generate email'}
          </button>
        </div>

        {generatedEmail && (
          <div style={{ marginTop: '2rem' }}>
            <div style={{
              background: 'white',
              border: '0.5px solid #d3d1c7',
              borderRadius: '12px',
              padding: '2rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0, color: '#2c2c2a' }}>
                  Your email
                </h3>
                <button
                  onClick={copyToClipboard}
                  style={{
                    background: 'white',
                    border: '0.5px solid #d3d1c7',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    color: '#2c2c2a',
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => (e.target.style.background = '#f1efe8')}
                  onMouseLeave={(e) => (e.target.style.background = 'white')}
                >
                  {emailCopied ? '✓ Copied' : 'Copy'}
                </button>
              </div>
              <p style={{
                whiteSpace: 'pre-wrap',
                fontSize: '14px',
                lineHeight: '1.6',
                margin: 0,
                color: '#2c2c2a',
                fontFamily: 'monospace',
              }}>
                {generatedEmail}
              </p>
            </div>

            <div style={{ marginTop: '2rem', background: 'white', border: '0.5px solid #d3d1c7', borderRadius: '12px', padding: '2rem' }}>
              <p style={{ fontSize: '14px', color: '#888780', marginBottom: '1rem', margin: '0 0 1rem' }}>
                Want all 5 templates + framework? Get The Respectful No PDF ($20)
              </p>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="your@email.com"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '0.5px solid #d3d1c7',
                  borderRadius: '8px',
                  fontSize: '14px',
                  marginBottom: '0.75rem',
                  boxSizing: 'border-box',
                }}
              />
              <button
                onClick={() => window.location.href = 'https://rebeccamurrayco.carrd.co'}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#6B8E6F',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  marginBottom: '0.75rem',
                }}
                onMouseEnter={(e) => (e.target.style.background = '#5a7a5e')}
                onMouseLeave={(e) => (e.target.style.background = '#6B8E6F')}
              >
                Buy templates + work with Rebecca
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

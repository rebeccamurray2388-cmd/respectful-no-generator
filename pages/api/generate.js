export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { scenario, whatStoodOut, why } = req.body;

  if (!whatStoodOut || !why) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const scenarioDescriptions = {
    screened: 'Screened out but something stood out',
    madeItFar: 'Made it far but didn\'t convert',
    roleGap: 'Strong background, wrong specialty',
    stageMismatch: 'Right person, wrong growth stage',
    closeCall: 'Close call (keep in touch)'
  };

  const prompt = `You are a hiring manager writing a respectful rejection email. Generate a personalized rejection email based on these details:

Scenario: ${scenarioDescriptions[scenario] || scenario}
What stood out about the candidate: ${whatStoodOut}
Why they didn't move forward: ${why}

Write ONLY the email body (starting with "Hi [Name]," and ending with "Best," and the signature). No preamble. Keep it concise, specific, and human. 2-3 paragraphs max. Use [COMPANY] for company name placeholders if needed. Be warm but direct.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 500,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Claude API error:', data);
      return res.status(500).json({ error: 'Failed to generate email' });
    }

    const email = data.content[0].text;
    res.status(200).json({ email });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

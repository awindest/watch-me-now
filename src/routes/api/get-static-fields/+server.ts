// src/routes/api/submit-external/+server.js
export async function GET({ request }) {
  const data = await request.json(); // Get data from the incoming request

  try {
    const response = await fetch('https://custodian.interos.ai/v2/repositories/`${repository_id}`/custom_fields', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`, // Use environment variable for API key
        'Cache-Control': 'no-cache',
        'Accept': '*/*',
        'Connection': 'keep-alive'
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error(`External API error! status: ${response.status}`);
    }

    const result = await response.json();
    return new Response(JSON.stringify(result), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('Error proxying request to external API:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
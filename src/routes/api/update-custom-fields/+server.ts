// src/routes/api/submit-external/+server.js
export async function POST({ request }) {
  const data = await request.json(); // Get data from the incoming request

  try {
    const response = await fetch('/v1/organizations/static_custom_fields/values', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.EXTERNAL_API_KEY}` // Use environment variable for API key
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

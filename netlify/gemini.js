// File path: netlify/functions/gemini.js

exports.handler = async function (event) {
    // 1. Parse the prompt sent from your website's frontend
    const { prompt } = JSON.parse(event.body);
  
    // 2. Access the secret API key stored securely in Netlify's environment
    const apiKey = AIzaSyAw0koSb1haL9BBgjPP7jvY75gXvipy5Nw;
  
    // 3. This is the official Gemini API endpoint
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
  
    try {
      // 4. Make the request to the Gemini API from the secure server
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      });
  
      // Handle errors if the API call fails
      if (!response.ok) {
        return {
          statusCode: response.status,
          body: JSON.stringify({ error: 'Gemini API call failed' }),
        };
      }
  
      // 5. Send the successful response from Gemini back to your website
      const data = await response.json();
      return {
        statusCode: 200,
        body: JSON.stringify(data),
      };
  
    } catch (error) {
      // Handle network or other unexpected errors
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Failed to fetch from Gemini API' }),
      };
    }
  };
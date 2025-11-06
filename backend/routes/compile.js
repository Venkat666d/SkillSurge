const router = require('express').Router();
const axios = require('axios');

router.post('/run', async (req, res) => {
  try {
    const { language, source, stdin } = req.body;
    if (!language || typeof source !== 'string') return res.status(400).json({ message: 'Invalid payload' });
    // Judge0 CE RapidAPI style placeholder
    const url = process.env.JUDGE0_API_URL;
    const headers = process.env.JUDGE0_API_KEY ? { 'X-RapidAPI-Key': process.env.JUDGE0_API_KEY } : {};
    const resp = await axios.post(
      `${url}/submissions?base64_encoded=false&wait=true`,
      { language_id: language, source_code: source, stdin: stdin || '' },
      { headers }
    );
    res.json({ stdout: resp.data.stdout, stderr: resp.data.stderr, time: resp.data.time });
  } catch (e) {
    res.status(500).json({ message: 'Compile service error' });
  }
});

module.exports = router;




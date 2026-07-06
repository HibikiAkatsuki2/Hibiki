export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // もしトップページにアクセスされたら、エラーじゃなくて案内を出す
  if (req.url === '/' || req.url === '' || req.url === '/api/proxy') {
    return res.status(200).send('Proxy is running! Append your path to the URL.');
  }

  // 本物の送り先（URLの後ろに続く文字をくっつける）
  const targetUrl = 'https://daydreamx.global.ssl.fastly.net' + req.url.replace('/api/proxy', ''); 

  try {
    const response = await fetch(targetUrl, {
      method: req.method,
      headers: { 'Content-Type': 'application/json' },
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body)
    });
    const data = await response.text();
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
}


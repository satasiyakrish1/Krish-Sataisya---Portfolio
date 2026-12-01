const crypto = require('crypto');

const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif)$/i;

const hmac = (key, msg) => crypto.createHmac('sha256', key).update(msg).digest();
const sha256Hex = (msg) => crypto.createHash('sha256').update(msg).digest('hex');

function signR2ListRequest(host, path, query, accessKeyId, secretAccessKey) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';
  const payloadHash = sha256Hex('');

  const canonicalHeaders = `host:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const signedHeaders = 'host;x-amz-content-sha256;x-amz-date';
  const canonicalRequest = ['GET', path, query, canonicalHeaders, signedHeaders, payloadHash].join('\n');

  const scope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256Hex(canonicalRequest)].join('\n');

  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  return {
    'x-amz-date': amzDate,
    'x-amz-content-sha256': payloadHash,
    Authorization: `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
}

function parseListXml(xml) {
  const files = [];
  const blockRe = /<Contents>([\s\S]*?)<\/Contents>/g;
  let m;
  while ((m = blockRe.exec(xml)) !== null) {
    const block = m[1];
    const key = (block.match(/<Key>([\s\S]*?)<\/Key>/) || [])[1];
    const lastModified = (block.match(/<LastModified>([\s\S]*?)<\/LastModified>/) || [])[1];
    const size = Number((block.match(/<Size>([\s\S]*?)<\/Size>/) || [])[1] || 0);
    if (key && IMAGE_RE.test(key) && !key.startsWith('thumbs/')) {
      files.push({
        key: key.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'),
        lastModified: lastModified || '',
        size,
      });
    }
  }
  return files.sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified));
}

exports.handler = async () => {
  const accountId = process.env.R2_ACCOUNT_ID || 'db8c5a68c3e726d7e430d66b374f46fb';
  const bucket = process.env.R2_BUCKET || 'portfolio';
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
    'Cache-Control': 'public, max-age=30',
  };

  if (!accessKeyId || !secretAccessKey) {
    return {
      statusCode: 503,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'R2 credentials not configured' }),
    };
  }

  const host = `${accountId}.r2.cloudflarestorage.com`;
  const path = `/${bucket}`;
  const query = 'list-type=2';
  const headers = signR2ListRequest(host, path, query, accessKeyId, secretAccessKey);

  try {
    const res = await fetch(`https://${host}${path}?${query}`, { headers });
    if (!res.ok) {
      return { statusCode: res.status, headers: corsHeaders, body: JSON.stringify({ error: 'R2 list failed' }) };
    }
    const xml = await res.text();
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ files: parseListXml(xml) }) };
  } catch (err) {
    return { statusCode: 500, headers: corsHeaders, body: JSON.stringify({ error: err.message }) };
  }
};

export const SAMPLE_TEXT = `# Debugging notes — please help me figure out why my curl is failing

curl -X POST https://api.openai.com/v1/chat/completions \\
  -H "Authorization: Bearer sk-proj-REPLACE_ME_WITH_REAL_KEY_SAMPLE_ONLY" \\
  -H "x-api-key: sk-live-FAKE_FAKE_FAKE_FAKE_FAKE_FAKE_FAKE" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"gpt-4o","messages":[{"role":"user","content":"hi"}]}'

AWS creds I was using in ~/.aws/credentials (probably shouldn't paste these but oh well):
  aws_access_key_id = AKIAI44QH8DHBEXAMPLE
  aws_secret_access_key = FAKEwJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

My GitHub token: ghp_FAKE_FAKE_FAKE_FAKE_FAKE_FAKE0000000
A Slack bot token I think: xoxb-FAKE-FAKE-FAKE-FAKE
A Google API key: AIza_FAKE_FAKE_FAKE_FAKE_FAKE_FAKE000000000000000

A JWT from our auth service:
  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkphbmUgRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

Misc PII that probably shouldn't be in the prompt either:
  email:   jane.doe@example.com
  phone:   +1 (415) 555-0134
  ssn:     078-05-1120
  card:    4111 1111 1111 1111
  server:  203.0.113.42  (public, but still)

DB connection string (password in URL!):
  postgres://dbuser:SuperSecretP@ssw0rd@db.example.com:5432/prod?sslmode=require

Call the webhook:
  curl 'https://hooks.example.com/ingest?token=abc123secretXYZ&user=jane'

And my password for the staging admin is password: h0rs3-batt3ry-staple!

-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA0Z3VS...pretend...this...is...a...real...key...
...
-----END RSA PRIVATE KEY-----
`;

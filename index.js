const express = require('express');
const { RtcTokenBuilder, RtcRole } = require('agora-access-token');

const app = express();
const PORT = process.env.PORT || 3000;

const APP_ID = process.env.APP_ID || 'e948d2bdc9684fe9aed18b9cfc39b10c';
const APP_CERTIFICATE = process.env.APP_CERTIFICATE || 'APNA_PRIMARY_CERTIFICATE_YAHAN_DALEIN';

app.get('/', (req, res) => {
  res.send('Agora Token Server is Running!');
});

app.get('/rtc/:channelName/:role/:uid', (req, res) => {
  const channelName = req.params.channelName;
  const uid = parseInt(req.params.uid, 10) || 0;
  const role = req.params.role === 'teacher' ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER;

  const expirationTimeInSeconds = 3600; // 1 ghante ka fresh token har baar
  const currentTimestamp = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

  const token = RtcTokenBuilder.buildTokenWithUid(
    APP_ID, APP_CERTIFICATE, channelName, uid, role, privilegeExpiredTs
  );

  return res.json({ rtcToken: token });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

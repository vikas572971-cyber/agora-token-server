const express = require('express');
const { RtcTokenBuilder, RtcRole } = require('agora-access-token');

const app = express();
const PORT = process.env.PORT || 3000;

// Direct hardcoded App ID aur Certificate (taaki purane Render Environment Variables conflict na karein)
const APP_ID = 'e948d2bdc9684fe9aed18b9cfc39b10c';
const APP_CERTIFICATE = '904423894ed04e9a97877bbc3ab8a142';

app.get('/', (req, res) => {
  res.send('Agora Token Server is Running!');
});

app.get('/rtc/:channelName/:role/:uid', (req, res) => {
  const channelName = req.params.channelName;
  const uid = parseInt(req.params.uid, 10) || 0;
  const role = req.params.role === 'teacher' ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER;

  const expirationTimeInSeconds = 3600;
  const currentTimestamp = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

  const token = RtcTokenBuilder.buildTokenWithUid(
    APP_ID, APP_CERTIFICATE, channelName, uid, role, privilegeExpiredTs
  );

  return res.json({
    rtcToken: token,
    appIdUsed: APP_ID,
    channel: channelName,
    uid: uid
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require('express');
const { RtcTokenBuilder, RtcRole } = require('agora-access-token');

const app = express();
const PORT = process.env.PORT || 3000;

// HimachalGK_Live project ka exact App ID aur Certificate
const APP_ID = '7304dc4f6cb242a68d49891bd6adb908';
const APP_CERTIFICATE = '4af749a8abda47e0b0dc7ad1cb8ab02f';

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

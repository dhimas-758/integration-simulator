const express = require('express');
const router = express.Router();


// Simpan counter dalam memory (global variable)
let requestCounter = 0;
let resetTimer = null;
const RESET_TIMEOUT_MS = 30_000; // 30 detik

router.post('/simulator/posting', (req, res) => {
  const body = req.body;
  const responseData = { ...body };

  function scheduleCounterReset() {
  if (resetTimer) clearTimeout(resetTimer); // batalkan timer lama
  resetTimer = setTimeout(() => {
    requestCounter = 0;
    console.log(`[${formatTimestamp(new Date())}]Counter posting auto-reset after 30s idle`);
  }, RESET_TIMEOUT_MS);
}

  // Timestamp response
  const now = new Date();
  const formatTwoDigit = (n) => String(n).padStart(2, '0');
  const responseTime =
    now.getFullYear().toString() +
    formatTwoDigit(now.getMonth() + 1) +
    formatTwoDigit(now.getDate()) +
    formatTwoDigit(now.getHours()) +
    formatTwoDigit(now.getMinutes()) +
    formatTwoDigit(now.getSeconds());

  function formatTimestamp(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const year = date.getFullYear();
  const month = months[date.getMonth()];
  const day = String(date.getDate()).padStart(2, '0');

  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  const second = String(date.getSeconds()).padStart(2, '0');
  const millis = String(date.getMilliseconds()).padStart(3, '0');

  return `${day}-${month}-${year} ${hour}:${minute}:${second}.${millis}`;
}

/*
  if (requestCounter === 2) {
    requestCounter = 0; // reset counter
    scheduleCounterReset();
    responseData.RESPONSE_CODE = '0000';
    responseData.RESPONSE_MESSAGE = 'Success';
    responseData.KSMID = 'KSM0123';
    responseData.RESPONSE_TIME = responseTime;
    console.log(`[${formatTimestamp(new Date())}]Response data:`);
    console.log(responseData);

    return res.status(200).json(responseData);
  }


  if (requestCounter === 2) {
    requestCounter = 0; // reset counter
    scheduleCounterReset();
    responseData.RESPONSE_CODE = '0000';
    responseData.RESPONSE_MESSAGE = 'Success';
    responseData.KSMID = 'KSM0123';
    responseData.RESPONSE_TIME = responseTime;
    console.log(`[${formatTimestamp(new Date())}]Response data:`);
    console.log(responseData);

    return res.status(200).json(responseData);
  }
*/


   requestCounter += 1;
   scheduleCounterReset();
   responseData.RESPONSE_CODE = '0000';
   responseData.RESPONSE_MESSAGE = 'Success';
   responseData.KSMID = 'KSM0123';
   responseData.RESPONSE_TIME = responseTime;
   console.log(`[${formatTimestamp(new Date())}]Response data:`);
   console.log(responseData);

   return res.status(200).json(responseData);
});

module.exports = router;

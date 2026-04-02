/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
// const tType = 'VO Admin';

const postAdminUserLogin = (req) => {
  if(!req.body.usrID || !req.body.password) {
    const mandatory = SetRes.mandatory();
    return {isTrue: false, result: mandatory};
  } else {
    return {isTrue: true};
  }
}

const adminFPVald = (req) => {
  if(!req.body.usrID) {
    const msdReqFields = SetRes.msdReqFields();
    return {isTrue: false, result: msdReqFields};
  } else {
    return {isTrue: true};
  }
}

const adminFPOtpVald = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadotoken) {
    const tdr = SetRes.tokenRequired();
    return { isTrue: false, result: tdr };
  } else if (!reqBody.otp) {
    const mrf = SetRes.msdReqFields();
    return { isTrue: false, result: mrf };
  } else {
    return { isTrue: true };
  }
}

// const otpTokenValdn = (tknRes) => {
//   if (tknRes.isExpired) {
//     const te = SetRes.tokenExpired();
//     return { flag: false, result: te };
//   } else {
//     return { flag: true, result: tknRes.tokenData }; 
//   }
// }

const AdminRestPwdVald = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadotoken) {
    const tdr = SetRes.tokenRequired();
    return { isTrue: false, result: tdr };
  } else if (!reqBody.password) {
    const mrf = SetRes.msdReqFields();
    return { isTrue: false, result: mrf };
  } else {
    return { isTrue: true };
  }
}

const tokenValdtn = (tokenData) => {
  if (!tokenData) {
    const it = SetRes.invalidToken();
    return { isTrue: false, result: it };
  } else if (tokenData.isExpired) {
    const te = SetRes.tokenExpired();
    return { isTrue: false, result: te };
  // } else if (tokenData.tokenData && tokenData.tokenData.tt !== tType) {
  //   const ad = SetRes.accessDenied();
  //   return { isTrue: false, result: ad };
  } else {
    return { isTrue: true };
  }
}

module.exports = {
postAdminUserLogin, adminFPVald, adminFPOtpVald, /* otpTokenValdn, */ AdminRestPwdVald, tokenValdtn
};

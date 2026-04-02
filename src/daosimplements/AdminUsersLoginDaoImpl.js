/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const setAdmnUsrData = (uResObj) => {
  const uObj = setUserObj(uResObj);
  return uObj;
}
  
const setLoginQuery = (reqBody) => {
  return { delFlag: false, $or: [{ refUID: reqBody.usrID }, { myPrimary: reqBody.usrID }] };
}

const userGetQuery = (reqBody) => {
  return {delFlag: false, emID: reqBody.usrID};
}

const userOtpGetQuery = (reqBody) => {
  return {delFlag: false, uHoda: 'Active', _id: reqBody._id};
}

const setOtpUserData = (otpObj, decodedTokenData, currentUTC) => {
  return {
    otp: otpObj.strHash,
    otpLav: otpObj.salt,
    uuType: decodedTokenData.ur || 'Admin',
    uUser: decodedTokenData.uid,
    uuName: decodedTokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const passwordResetData = (currentUTC, passwordObj, decodedTokenData) => {
  return {
    otp: '',
    otpLav: '',
    logPswd: passwordObj.strHash,
    logPswdLav: passwordObj.salt,
    uuRakam: decodedTokenData.ur || decodedTokenData.tt,
    uUser: decodedTokenData.uid,
    uUserName: decodedTokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

// const otpSaltQuery = (reqBody, recordId) => {
//   return {delFlag: false, _id: recordId };
// }

module.exports = {
  setAdmnUsrData, setLoginQuery, userGetQuery, userOtpGetQuery, setOtpUserData, passwordResetData, /*otpSaltQuery*/
};

const setUserObj = (uResObj) => {
  return {
    createdBy: uResObj.idSeq.seq,
    name: uResObj.pName || '',
    displayName: uResObj.mName || '',
    mobCc: uResObj.mobCc || '',
    mobNum: uResObj.mobNum || '',
    emID: uResObj.emID || '',
    userId: uResObj.refUID,
    primary: uResObj.mpType,
    primaryVerified: uResObj.mpVerifyFlag,
    altMobCc: uResObj.altMobCc,
    altMobNum: uResObj.altMobNum,
    altEmID: uResObj.altEmID,
    dob: uResObj.ptRoju || '',
    gender: uResObj.lingam || '',

    userType: uResObj.uRakam,
    userRole: uResObj.uPatra,
    designation: uResObj.uStayi || '',

    ppPath: uResObj.piPath || '',
    ppName: uResObj.pIcon || '',
    ppDisplay: uResObj.piActualName || '',
    bgppPath: uResObj.bgPicPath || '',
    bgppName: uResObj.bgPic || '',
    bgPicDisplay: uResObj.bgPicActualName || ''
  };
}
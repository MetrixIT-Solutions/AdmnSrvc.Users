/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var fs = require('fs');
var { v4: uuidv4 } = require('uuid');
const CommonSrvc = require('../services/CommonSrvc');

const getAdminUsersList = (reqBody, tokenData) => {
  const accessQuery = accessByUser(tokenData);
  const searchStr = reqBody.searchStr || '';
  const query = {
    delFlag: false,
    ...accessQuery,
    $or: [
      { 'pName': { $regex: searchStr, $options: 'i' } },
      { 'mobCcNum': { $regex: searchStr, $options: 'i' } },
      { 'emID': { $regex: searchStr, $options: 'i' } },
      { 'refUID': { $regex: searchStr, $options: 'i' } },
      { 'idSeq.seq': { $regex: searchStr, $options: 'i' } }
    ],
  };
  const sort = reqBody.sortBy || { cDtNum: -1 };
  return { query, sort };
}

const getAdminUsers = (reqBody, tokenData) => {
  const accessQuery = accessByUser(tokenData);
  const query = {
    delFlag: false,
    emID: reqBody.custEmail,
    ...accessQuery,
  }
  return query;
}

const setUserData = (reqBody, file, tokenData, callback) => {
  const currentUTC = CommonSrvc.currUTCObj();
  setProfileImageData(file, currentUTC, (piObj) => {
    const userObj = setAdminUserData(reqBody, tokenData, piObj, currentUTC);
    callback(userObj);
  });
}

const setAdminUserCLrData = (data) => {
  const newData = { refUIDClsd: data.refUID, myPrimaryClsd: data.myPrimary };
  const clsdUserObj = { ...data, ...newData };
  return clsdUserObj;
}

const editAdminUserData = (reqBody, _id, tokenData) => {
  const query = { _id, delFlag: false };
  const updateObj = setAdminUserUpdateData(reqBody, tokenData);
  return { query, updateObj };
}

const editAdminUserStatusClsdData = (reqBody, data) => {
  return { ...data };
}

const getAdminUserView = (recordId) => {
  return { _id: recordId, delFlag: false };
}

const editAdminUserStatusData = (reqBody, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const query = { _id: reqBody.recordId, delFlag: false };
  const updateObj = {
    uHoda: reqBody.status,

    uuRakam: tokenData.ur || 'Admin',
    uUser: tokenData.iss,
    uUserName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  }
  return { query, updateObj };
}

const editAdminUserPwsdChange = (reqBody, tokenData) => {
  const query = { _id: reqBody.recordId, delFlag: false };
  const updateObj = editAdminUserPassWorddChange(reqBody, tokenData);
  return { query, updateObj };
}

const editAdminUserClsdData = (reqBody, data) => {
  return { ...data, refUIDClsd: reqBody.userId, myPrimaryClsd: reqBody.primary };
}

module.exports = {
  getAdminUsersList, getAdminUsers, setUserData, setAdminUserCLrData, editAdminUserData, editAdminUserClsdData, getAdminUserView, editAdminUserStatusData,
  editAdminUserStatusClsdData, editAdminUserPwsdChange
};

const accessByUser = (tokenData) => {
  switch (tokenData.uid) {
    case 'superadmin':
      return {};
    default:
      return { _id: tokenData.iss }
  }
}

const setProfileImageData = (file, currentUTC, cb) => {
  if (file) {
    const piActualName = file.originalname;
    const fileArr = file.destination ? file.destination.split('profiles/') : [];
    const uid = fileArr.length > 1 ? fileArr[1] : uuidv4();

    const fileExt = file.filename.split('.');
    const pIcon = currentUTC.currUTCDtTmNum + '.' + fileExt[fileExt.length - 1];
    const fileLoc = file.destination + '/' + pIcon;
    fs.rename(file.destination + '/' + file.filename, fileLoc, () => {
      cb({ uid, pIcon, piActualName, piPath: config.apiDomain + fileLoc });
    });
  } else {
    const uid = uuidv4();
    cb({ uid, pIcon: null, piActualName: null, piPath: null });
  }
}

const setAdminUserData = (reqBody, tokenData, piObj, currentUTC) => {
  const logPswdLav = reqBody.password ? CommonSrvc.genSalt(32) : '';
  const logPswdObj = logPswdLav ? CommonSrvc.encryptStr(reqBody.password, logPswdLav) : { salt: '', strHash: '' };
  const passObj = logPswdObj.salt ? {
    logPswd: logPswdObj.strHash,
    logPswdLav: logPswdObj.salt
  } : {};
  return {
    _id: piObj.uid,
    idSeq: {
      seq: reqBody.countryCode + reqBody.stateCode + currentUTC.currUTCYear + currentUTC.currUTCMonth + currentUTC.currUTCDay,
      desamCode: reqBody.countryCode,
      rastrCode: reqBody.stateCode,
      year: currentUTC.currUTCYear,
      month: currentUTC.currUTCMonth,
      day: currentUTC.currUTCDay
    },

    pName: reqBody.fullName,
    mName: reqBody.shortName,
    mobCc: reqBody.mobCc || '',
    mobNum: reqBody.mobNmumber || '',
    mobCcNum: reqBody.mobCcNum || '',
    emID: reqBody.emailId || '',
    refUID: reqBody.userId,
    myPrimary: reqBody.primary,
    mpType: reqBody.primaryType,
    // mpVerifyFlag: reqBody.primaryVerified,
    altMobCc: reqBody.altMobCc || '',
    altMobNum: reqBody.altMobileNumber || '',
    altMobCcNum: reqBody.altMobCcNum || '',
    altEmID: reqBody.alternateEmail,
    ptRoju: reqBody.dob || '',
    lingam: reqBody.gender || '',

    uHoda: reqBody.status,
    uRakam: reqBody.userType,
    uPatra: reqBody.userRole,
    uStayi: reqBody.designation || '',
    ...passObj,

    pIcon: piObj.pIcon,
    piActualName: piObj.piActualName,
    piPath: piObj.piPath,

    cuType: tokenData.ur,
    cUser: tokenData.iss,
    cuName: tokenData.pn,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: tokenData.ur,
    uUser: tokenData.iss,
    uuName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const setAdminUserUpdateData = (reqBody, tokenData) => {
  const logPswdLav = reqBody.password ? CommonSrvc.genSalt(32) : '';
  const logPswdObj = logPswdLav ? CommonSrvc.encryptStr(reqBody.password, logPswdLav) : { salt: '', strHash: '' };
  const passObj = logPswdObj.salt ? {
    logPswd: logPswdObj.strHash,
    logPswdLav: logPswdObj.salt
  } : {};
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    pName: reqBody.fullName,
    mName: reqBody.shortName,
    mobCc: reqBody.mobCc || '',
    mobNum: reqBody.mobNmumber || '',
    mobCcNum: reqBody.mobCcNum || '',
    emID: reqBody.emailId,
    refUID: reqBody.userId,
    myPrimary: reqBody.primary,
    mpType: reqBody.primaryType,
    // mpVerifyFlag: reqBody.primaryVerified,
    altMobCc: reqBody.altMobCc || '',
    altMobNum: reqBody.altMobileNumber || '',
    altMobCcNum: reqBody.altMobCcNum || '',
    altEmID: reqBody.alternateEmail,
    ptRoju: reqBody.dob || '',
    lingam: reqBody.gender || '',

    uHoda: reqBody.status,
    uRakam: reqBody.userType,
    uPatra: reqBody.userRole,
    uStayi: reqBody.designation || '',
    ...passObj,

    uuRakam: tokenData.ur || 'Admin',
    uUser: tokenData.iss,
    uUserName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const editAdminUserPassWorddChange = (reqBody, tokenData) => {
  const logPswdLav = reqBody.password ? CommonSrvc.genSalt(32) : '';
  const logPswdObj = logPswdLav ? CommonSrvc.encryptStr(reqBody.password, logPswdLav) : { salt: '', strHash: '' };
  const passObj = logPswdObj.salt ? {
    logPswd: logPswdObj.strHash,
    logPswdLav: logPswdObj.salt
  } : {};
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    ...passObj,

    uuRakam: tokenData.ur || 'Admin',
    uUser: tokenData.iss,
    uUserName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}
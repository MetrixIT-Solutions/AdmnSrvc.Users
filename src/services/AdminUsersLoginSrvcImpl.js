/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const tokens = require('../tokens');
const SetRes = require('../SetRes');
const LoginDaoImpl = require('../daosimplements/AdminUsersLoginDaoImpl');
const randomNumber = require('random-number');
const CommonSrvc = require('../services/CommonSrvc');
const AdminUsersLoginDao = require('../daos/AdminUsersLoginDao');
const mailSub = 'IndiFly365-ForgotPassword-OTP';
const mailMsg01 = '<p>No Reply, this is system generated mail</p> </br> <p>IndiFly365 - Forgot Password Verification OTP: <h1>';
const mailMsg02 = '</h1> </p>';
const config = require('config');
const sendMail = require('../../config/mail');
const logger = require('../lib/logger');

const us = {active: 'Active', blocked: 'Blocked', hold: 'Hold', inactive: 'Inactive'};

const validateAdminUserStatus = (uObj) => {
  if(uObj.uHoda === us.active) {
    return {status: '200'};
  } else if(uObj.uHoda === us.blocked) {
    const bAcc = SetRes.accBlocked();
    return bAcc;
  } else if(uObj.uHoda === us.hold) {
    const hAcc = SetRes.accHold();
    return hAcc;
  } else if(uObj.uHoda === us.inactive) {
    const iaAcc = SetRes.accInactive();
    return iaAcc;
  } else {
    const invd = SetRes.invalid();
    return invd;
  }
}

const setAdmnUsrLoginRes = (uResObj, res, callback) => {
  const infadatoken = tokens.infadTokenGeneration(uResObj, res);
  if(infadatoken) {
    const uObj = LoginDaoImpl.setAdmnUsrData(uResObj);
    const ls = SetRes.loginSuccess(uObj);
    callback(ls);
  } else {
    const uke = SetRes.unKnownErr({});
    callback(uke);
  }
}

const adminOtpUpdate = (reqBody, userId, decodedTokenData, res, callback) => {
  const otpNumberLimit = { min: 100000, max: 999999, integer: true };
  const otpNumber = randomNumber(otpNumberLimit).toString();
  const currentUTC = CommonSrvc.currUTCObj();
  const genSalt =  CommonSrvc.genSalt(config.mySaltLen);
  const pswObj = CommonSrvc.encryptStr(otpNumber, genSalt);
  if (pswObj && pswObj.strHash) {
    const updateObj = LoginDaoImpl.setOtpUserData(pswObj, decodedTokenData, currentUTC);
    const userUpdateQuery = LoginDaoImpl.userGetQuery(reqBody);
    AdminUsersLoginDao.userAdminUpdate(userUpdateQuery, updateObj, (otpRes) => {
      if (otpRes.status == '200') {
        const otpResult = otpRes.resData.result;
        const token = tokens.otpTokenGeneration(otpResult, 'forgot', res);
        if(token) {
          sendOtpToEmail(reqBody.usrID, otpNumber);
          callback({ httpStatus: 200, status: '201', resData: { otpNumber, email: reqBody.usrID, otpMessage: 'OTP Sent Successfully' } });
        } else {
          logger.error('There was an Un-known Error in services/AdminUsersLoginSrvcImpl.js at sendOtpToemail - otpTokenGeneration: Token generation failed');
          callback({ httpStatus: 400, status: '181', resData: { otpMessage: 'OTP Sent failed' } });
        }
      } else
        callback({ httpStatus: otpRes.httpStatus, status: '183', resData: { email: reqBody.usrID, otpMessage: 'OTP Sent failed' } });
    });
  } else {
    logger.error('There was an Error in services/AdminUsersLoginSrvcImpl.js, at admnOtpUpdate: OTP Sent failed');
    callback({ httpStatus: 400, status: '183', result: { email: reqBody.usrID, otpMessage: 'OTP Sent failed' } });
  }
}

const verifyOTPResponse = (tokenDecodedData, otpNumber, res, callback) =>  {
  const query = LoginDaoImpl.userOtpGetQuery(tokenDecodedData);
  AdminUsersLoginDao.getUserData(query, (userObj) => {
    if (userObj.status == '200') {
      const pswObj =  CommonSrvc.encryptStr(otpNumber, userObj.resData.result.otpLav);
      if (pswObj.strHash == userObj.resData.result.otp) {
        const token = tokens.otpTokenGeneration(userObj.resData.result, 'reset-password', res);
        if (token) {
          // Update otp and otpLav empty
          callback({ httpStatus: 200, status: '202', resData: { otpMessage: 'OTP verified successfully' } });
        } else {
          logger.error('There was an Un-known Error in services/AdminUsersLoginSrvcImpl.js at verifyOTPResponse - loginOTPTokenGeneration: Token generation failed');
          callback({ httpStatus: 500, status: '182', resData: { otpMessage: 'OTP verification failed' } });
        }
      } else {
        logger.error('There was an Error in services/AdminUsersLoginSrvcImpl.js at verifyOTPResponse - passwordEncryption: OTP verification failed');
        callback({ httpStatus: 400, status: '181', resData: { otpMessage: 'OTP verification failed' } });
      }
    } else {
      logger.error('There was an Error in services/AdminUsersLoginSrvcImpl.js at verifyOTPResponse - UserLogin: OTP verification failed');
      callback({ httpStatus: 400, status: '181', resData: { otpMessage: 'OTP verification failed' } });
    }
  });
}

module.exports = {
  setAdmnUsrLoginRes, validateAdminUserStatus, adminOtpUpdate, verifyOTPResponse
};

const sendOtpToEmail = (email, otpNumber) => {
  sendMail.sendEMail(email, mailSub, `${mailMsg01}${otpNumber}${mailMsg02}`, (resObj) => {});
}

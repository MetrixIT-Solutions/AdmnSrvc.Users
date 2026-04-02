/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const config = require('config');
const LoginSrvcImpl = require('./AdminUsersLoginSrvcImpl');
const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const CommonSrvc = require('./CommonSrvc');
const AdminUsersLoginDaoImpl = require('../daosimplements/AdminUsersLoginDaoImpl');
const AdminUsersLoginDao = require('../daos/AdminUsersLoginDao');

const invalidPswd = 'Entered wrong password';

// ---------------------- BEGIN Login Service ---------------------- //
const postAdminUserLogin = (req, res, next, passport, callback) => {
  require('../passport')(passport);
  passport.authenticate('inf365ad-admin-local-login', (resObj) => {
    try {
      if(resObj.status === '200') {
        LoginSrvcImpl.setAdmnUsrLoginRes(resObj.resData.result, res, callback);
      } else {
        callback(resObj);
      }
    } catch (error) {
      logger.error('Unknown Error in services/AdminUsersLoginSrvc.js, at postAdminUserLogin(catch):' + error);
      const uke = SetRes.unKnownErr();
      callback(uke);
    }
  })(req, res, next);
}
// ---------------------- END Login Service ---------------------- //

const passportVerifyAdminUserLogin = (uResObj, password, callback) => {
  const userData = uResObj;

  const au = LoginSrvcImpl.validateAdminUserStatus(userData);
  if(au.status === '200') {
    const pswdObj = CommonSrvc.encryptStr(password, userData.logPswdLav);
    if (pswdObj.strHash === userData.logPswd) {
      const ls = SetRes.loginSuccess(userData);
      callback(ls);
    } else {
      const ic = SetRes.invalidCredentials(invalidPswd);
      callback(ic);
    }
  } else {
    callback(au);
  }
}

const AdminForgotPswd = (reqBody, res, callback) => {
  const query = AdminUsersLoginDaoImpl.userGetQuery(reqBody);
  AdminUsersLoginDao.getUserData(query, uResObj => {
    if(uResObj.status == '200') {
      const decodedTokenData = { uid: uResObj?.resData?.result.uUser, pn: uResObj?.resData?.result.pName};
      LoginSrvcImpl.adminOtpUpdate(reqBody, uResObj?.resData?.result._id, decodedTokenData, res, callback);
    } else {
      callback(uResObj);
    }
  });
}

const AdminForgotPswdOtpVer = (reqBody, tokenDecodedData, res, callback) => {
  LoginSrvcImpl.verifyOTPResponse(tokenDecodedData, reqBody.otp, res, callback);  
}

const AdminResetPswd = (reqBody, decodeData, callback) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const genSalt =  CommonSrvc.genSalt(config.mySaltLen);
  const pswObj = CommonSrvc.encryptStr(reqBody.password, genSalt);
  const updateObj = AdminUsersLoginDaoImpl.passwordResetData(currentUTC, pswObj, decodeData);
  const userUpdateQuery = AdminUsersLoginDaoImpl.userOtpGetQuery(decodeData);
  AdminUsersLoginDao.userAdminUpdate(userUpdateQuery, updateObj, callback);
}

module.exports = {
  postAdminUserLogin, passportVerifyAdminUserLogin, AdminForgotPswd, AdminForgotPswdOtpVer, AdminResetPswd
};

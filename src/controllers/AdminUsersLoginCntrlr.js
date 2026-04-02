/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const util = require('../lib/util');
const SetRes = require('../SetRes');
const LoginCtrlVldtns = require('../../src/controllers/LoginCtrlVldtns');
const LoginSrvc = require('../services/AdminUsersLoginSrvc');
const tokens = require('../tokens');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiResponse(res, resObj);
}

// usrID: superadmin
// password: skill@123
const postAdminUserLogin = (req, res, next, passport) => {
  const vldRes = LoginCtrlVldtns.postAdminUserLogin(req);
  if(vldRes.isTrue) {
    LoginSrvc.postAdminUserLogin(req, res, next, passport, (resObj) => {
      util.sendApiResponse(res, resObj);
    });
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

const postAdminForgotPswd = (req, res) => {
  const vldRes = LoginCtrlVldtns.adminFPVald(req);
  if(vldRes.isTrue) {
    LoginSrvc.AdminForgotPswd(req.body, res, (resObj) => {
      util.sendApiResponse(res, resObj);
    });
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

const postAdminForgotPswdOtpVer = (req, res) => {
  const vldRes = LoginCtrlVldtns.adminFPOtpVald(req);
  if(vldRes.isTrue) {
    const tknRes = tokens.adminUserTokenDecode(req.headers.infadotoken);
    const tokenvald = LoginCtrlVldtns.tokenValdtn(tknRes);
    if (tokenvald.isTrue) {
      LoginSrvc.AdminForgotPswdOtpVer(req.body, tknRes.tokenData, res, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tokenvald.result);
    }
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

const postAdminResetPswd = (req, res) => {
  const vldRes = LoginCtrlVldtns.AdminRestPwdVald(req);
  if(vldRes.isTrue) {
    const tData = tokens.adminUserTokenDecode(req.headers.infadotoken);
    const tokenValid = LoginCtrlVldtns.tokenValdtn(tData);
    if (tokenValid.isTrue) {
      LoginSrvc.AdminResetPswd(req.body, tData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tokenValid.result);

    }
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

module.exports = {
  apiServerStatus, postAdminUserLogin, postAdminForgotPswd, postAdminForgotPswdOtpVer, postAdminResetPswd
};

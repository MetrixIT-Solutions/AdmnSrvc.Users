/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const AdminUsersLoginCntrlr = require('../../controllers/AdminUsersLoginCntrlr');

module.exports.controller = (app, passport) => {

  app.get('/', AdminUsersLoginCntrlr.apiServerStatus);

  app.post('/inf365/admin/user/login', (req, res, next) => AdminUsersLoginCntrlr.postAdminUserLogin(req, res, next, passport));
  app.post('/inf365/admin/user/forgot-password', AdminUsersLoginCntrlr.postAdminForgotPswd);
  app.post('/inf365/admin/user/forgot-password/otp-verify', AdminUsersLoginCntrlr.postAdminForgotPswdOtpVer);
  app.post('/inf365/admin/user/reset/password', AdminUsersLoginCntrlr.postAdminResetPswd);

};

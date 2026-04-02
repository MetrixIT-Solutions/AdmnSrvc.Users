/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var LocalStrategy = require('passport-local').Strategy;

const AdminUsersLoginDao = require('./daos/AdminUsersLoginDao');
const AdminUsersLoginDaoImpl = require('./daosimplements/AdminUsersLoginDaoImpl');
const LoginSrvc = require('./services/AdminUsersLoginSrvc');
// const SetRes = require('./SetRes');
// const logger = require('./lib/logger');

// const invalidUsr = 'Invalid User ID';

// --- Begining of passport
module.exports = (passport) => {

  passport.serializeUser((user, done) => done(null, user));
  passport.deserializeUser((user, done) => done(null, user));

  passport.use('inf365ad-admin-local-login', new LocalStrategy({
    usernameField: 'usrID',
    passwordField: 'password',
    passReqToCallback: true
  }, (req, usrID, password, callback) => {
    adminUserLogin(req.body, callback);
  }));
};
// --- End of passport  

/**
 * @param {Object} reqBody - request body object
 * @param {Function} callback - callback function
 */
const adminUserLogin = (reqBody, callback) => {
  const query = AdminUsersLoginDaoImpl.setLoginQuery(reqBody);
  AdminUsersLoginDao.getUserData(query, (resObj) => {
    if(resObj.status == '200') {
      LoginSrvc.passportVerifyAdminUserLogin(resObj.resData.result, reqBody.password, callback);
    } else {
      callback(resObj);
    }
  });
}
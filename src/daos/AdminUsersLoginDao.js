/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const AdminUsers = require('../schemas/AdminUsers');
const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const getUserData = (query, callback) => {
  AdminUsers.findOne(query).then((uResObj) => {
    if(uResObj && uResObj._id) {
      const result = SetRes.responseData(uResObj);
      callback(result);
    } else {
      const nD = SetRes.noData({});
      callback(nD);
    }
  }).catch((error) => {
    logger.error('There was an Un-konwn Error occured in daos/AdminUsersLoginDao.js, at getUserData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

const userAdminUpdate = (query, updateObj, callback) => {
  AdminUsers.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/AdminUsersLoginDao.js.js at userAdminUpdate: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

module.exports = {
  getUserData, userAdminUpdate
};

/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const AdminUsrs = require('../schemas/AdminUsers');
const AdminUsrsClsd = require('../schemas/AdminUsersClsd');

const getAdminUsersList = (crntPgNum, pageLimit, obj, callback) => {
  let resultObj = { admnUsersListCount: 0, admnUsersList: [] };
  AdminUsrs.find(obj.query).sort(obj.sort).skip((crntPgNum - 1) * pageLimit).limit(pageLimit).then((resObj) => {
    if (resObj && resObj.length > 0) {
      resultObj = { admnUsersListCount: resObj.length, admnUsersList: resObj };
      AdminUsrs.countDocuments(obj.query).then((resultCount) => {
        if (resultCount) {
          resultObj = { admnUsersListCount: resultCount, admnUsersList: resObj };
          const result = SetRes.responseData(resultObj);
          callback(result);
        } else {
          const result = SetRes.noData(resultObj);
          callback(result);
        }
      }).catch((errorCount) => {
        logger.error('Unknown Error in daos/AdminusersDAO.js, at getAdminUsersList(countDocuments):' + errorCount);
        const result = SetRes.unKnownErr(resultObj);
        callback(result);
      })
    }
  }).catch((error) => {
    logger.error('Unknown Error in daos/AdminusersDAO.js, at getAdminUsersList:' + error);
    const uke = SetRes.unKnownErr(resultObj);
    callback(uke);
  })
};

const getAdminUsers = (obj, callback) => {
  let resultObj = { admnUsersListCount: 0, admnUsersList: [] };
  AdminUsrs.find(obj).then((resObj) => {
    if (resObj && resObj.length > 0) {
      resultObj = { admnUsersListCount: resObj.length, admnUsersList: resObj };
      AdminUsrs.countDocuments(obj).then((resultCount) => {
        if (resultCount) {
          resultObj = { admnUsersListCount: resultCount, admnUsersList: resObj };
          const result = SetRes.responseData(resultObj);
          callback(result);
        } else {
          const result = SetRes.noData(resultObj);
          callback(result);
        }
      }).catch((errorCount) => {
        logger.error('Unknown Error in daos/AdminusersDAO.js, at getAdminUsersList(countDocuments):' + errorCount);
        const result = SetRes.unKnownErr(resultObj);
        callback(result);
      })
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Unknown Error in daos/AdminusersDAO.js, at getAdminUsersList:' + error);
    const uke = SetRes.unKnownErr(resultObj);
    callback(uke);
  })

}

const createUser = (createUserData, callback) => {
  createUserData.save().then((uResObj) => {
    const result = SetRes.responseData(uResObj);
    callback(result);
  }).catch((error) => {
    logger.error('There was an Un-konwn Error occured in daos/AdminusersDAO.js, at createUser:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

const updateAdminUser = (query, updateObj, callback) => {
  AdminUsrs.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/AdminUsersDAO.js.js at updateAdminUser: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  })
}

const updateAdminUserClsd = (query, updateObj, callback) => {
  AdminUsrsClsd.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/AdminUsersDAO.js.js at updateAdminUser: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  })
}

const getAdminUserView = (query, callback) => {
  AdminUsrs.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/AdminUsersDAO.js.js at getAdminUserView: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  })
}

module.exports = {
  getAdminUsersList, getAdminUsers, createUser, updateAdminUser, updateAdminUserClsd, getAdminUserView
};

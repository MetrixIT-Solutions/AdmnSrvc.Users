/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const AdmnUsrs = require('../schemas/AdminUsers');
const AdminUsersClsd = require('../schemas/AdminUsersClsd');
const AdminUsersDaoImpl = require('../daosimplements/AdminUsersDaoImpl');
const AdminUsersDAO = require('../daos/AdminUsersDao');

const getAdminUsersList = (reqBody, tokenData, callback) => {
  const obj = AdminUsersDaoImpl.getAdminUsersList(reqBody, tokenData);
  AdminUsersDAO.getAdminUsersList(reqBody.actPgNum, reqBody.rLimit, obj, callback);
}
const getAdminUsers = (reqBody, tokenData, callback) => {
  const obj = AdminUsersDaoImpl.getAdminUsers(reqBody, tokenData, callback);
  AdminUsersDAO.getAdminUsers(obj, callback);
}

const adminUserCreate = (reqBody, file, decodeData, callback) => {
  try {
    AdminUsersDaoImpl.setUserData(reqBody, file, decodeData.tokenData, (obj) => {
      const createUsrData = new AdmnUsrs(obj);
      AdminUsersDAO.createUser(createUsrData, (resObj) => {
        const data = resObj.resData.result;
        if (data && data._id) {
          const clsData = AdminUsersDaoImpl.setAdminUserCLrData(obj);
          const clsdData = new AdminUsersClsd(clsData);
          AdminUsersDAO.createUser(clsdData, (resObj1) => { });
          const sucess = SetRes.responseData(data);
          callback(sucess);
        } else {
          const noData = SetRes.createFailed({});
          callback(noData);
        }
      });
    });
  } catch (error) {
    logger.error('Un-known Error in service/AdminUsersSrvc.js at adminUserCreate' + error);
    const errorMsg = SetRes.unKnownErr({});
    callback(errorMsg);
  }
}

const updateAdminUser = (reqBody, recordId, tokenData, callback) => {
  const obj = AdminUsersDaoImpl.editAdminUserData(reqBody, recordId, tokenData);
  AdminUsersDAO.updateAdminUser(obj.query, obj.updateObj, (resObj) => {
    if (resObj.status == '200') {
      const updateObj = AdminUsersDaoImpl.editAdminUserClsdData(reqBody, obj.updateObj);
      AdminUsersDAO.updateAdminUserClsd(obj.query, updateObj, (resOb2) => { });
    }
    callback(resObj);
  });
}

const getAdminUserView = (recordId, callback) => {
  const obj = AdminUsersDaoImpl.getAdminUserView(recordId);
  AdminUsersDAO.getAdminUserView(obj, callback);
}

const AdminUserStatusUpdate = (reqBody, tokenData, callback) => {
  const obj = AdminUsersDaoImpl.editAdminUserStatusData(reqBody, tokenData);
  AdminUsersDAO.updateAdminUser(obj.query, obj.updateObj, (resObj) => {
    if (resObj.status == '200') {
      const updateObj = AdminUsersDaoImpl.editAdminUserStatusClsdData(reqBody, obj.updateObj);
      AdminUsersDAO.updateAdminUserClsd(obj.query, updateObj, (resObj2) => { });
    }
    callback(resObj);
  });
}

const AdminUserPwsdChange = (reqBody, tokenData, callback) => {
  const obj = AdminUsersDaoImpl.editAdminUserPwsdChange(reqBody, tokenData);
  AdminUsersDAO.updateAdminUser(obj.query, obj.updateObj, callback);
}

module.exports = {
  getAdminUsersList, getAdminUsers, adminUserCreate, updateAdminUser, getAdminUserView, AdminUserStatusUpdate,
  AdminUserPwsdChange
};

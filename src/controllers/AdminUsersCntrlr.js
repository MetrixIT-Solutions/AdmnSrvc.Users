/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var fs = require('fs');
var multer = require('multer');
var { v4: uuidv4 } = require('uuid');
const token = require('../tokens');
const util = require('../lib/util');
// const SetRes = require('../SetRes');

const AdminUsersSrvc = require('../services/AdminUsersSrvc');
const aucv = require('./AdminUsersCntrlrVldtns');

//----------------------BEGIN ADMIN USER APIS----------------------//

var storage = multer.diskStorage({
  destination: function (req, file, callback) {
    const uid = req.params.userId || uuidv4();
    const uplLoc = 'assets/files/profiles/' + uid;
    if (!fs.existsSync(uplLoc)) {
      fs.mkdirSync(uplLoc);
    }
    callback(null, uplLoc);
  },
  filename: function (req, file, callback) {
    callback(null, file.originalname);
  }
});
var upload = multer({ storage: storage }).single('profileImage');

const createAdminUsers = (req, res, next) => {
  upload(req, res, (err) => {
    const reqValid = aucv.admnUsrCreateVldtns(req);
    if (reqValid.flag) {
      const decodeData = token.adminUserRefreshToken(req.headers.infadatoken, res);
      const tokenValidation = aucv.tokenValidation(decodeData);
      if (tokenValidation.flag) {
        const reqBody = JSON.parse(req.body.userData);
        AdminUsersSrvc.adminUserCreate(reqBody, req.file, decodeData, (resObj) => {
          util.sendApiResponse(res, resObj);
        });
      } else {
        const admnResObj = tokenValidation.result;
        util.sendApiResponse(res, admnResObj);
      }
    } else {
      const valResObj = reqValid.result;
      util.sendApiResponse(res, valResObj);
    }
  });
}

const getAdminUsersList = (req, res, next) => {
  const listValidation = aucv.listValidation(req);
  if (listValidation.flag) {
    const decodedData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValidation = aucv.tokenValidation(decodedData);
    if (tokenValidation.flag) {
      AdminUsersSrvc.getAdminUsersList(req.body, decodedData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      const tokenRes = tokenValidation.result;
      util.sendApiResponse(res, tokenRes);
    }
  } else {
    const reqRes = listValidation.result;
    util.sendApiResponse(res, reqRes);
  }
}

const getAdminUsers = (req, res, next) => {
  const decodedData = token.adminUserRefreshToken(req.headers.infadatoken, res);
  const tokenValidation = aucv.tokenValidation(decodedData);
  if (tokenValidation.flag) {
    AdminUsersSrvc.getAdminUsers(req.body, decodedData.tokenData, (resObj) => {
      util.sendApiResponse(res, resObj);
    });
  } else {
    const tokenRes = tokenValidation.result;
    util.sendApiResponse(res, tokenRes);
  }
}

const updateAdminUser = (req, res, next) => {
  const reqEditValid = aucv.adminUsrEditVldtns(req);
  if (reqEditValid.flag) {
    const decodeData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValidation = aucv.tokenValidation(decodeData);
    if (tokenValidation.flag) {
      AdminUsersSrvc.updateAdminUser(req.body, req.params.recordId, decodeData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      const bResObj = tokenValidation.result;
      util.sendApiResponse(res, bResObj);
    }
  } else {
    const valResObj = reqEditValid.result;
    util.sendApiResponse(res, valResObj);
  }
}

const getAdminUserView = (req, res, next) => {
  const getAdminUserView = aucv.getAdminUserView(req);
  if (getAdminUserView.flag) {
    const decodedData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValidation = aucv.tokenValidation(decodedData);
    if (tokenValidation.flag) {
      AdminUsersSrvc.getAdminUserView(req.params.recordId, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      const tokenRes = tokenValidation.result;
      util.sendApiResponse(res, tokenRes);
    }
  } else {
    const reqRes = getAdminUserView.result;
    util.sendApiResponse(res, reqRes);
  }
}

const AdminUserStatusUpdate = (req, res, next) => {
  const reqEditValid = aucv.adminUsrStatusEditVldtns(req);
  if (reqEditValid.flag) {
    const decodeData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValidation = aucv.tokenValidation(decodeData);
    if (tokenValidation.flag) {
      AdminUsersSrvc.AdminUserStatusUpdate(req.body, decodeData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      const bResObj = tokenValidation.result;
      util.sendApiResponse(res, bResObj);
    }
  } else {
    const valResObj = reqEditValid.result;
    util.sendApiResponse(res, valResObj);
  }
}

const AdminUserPwsdChange = (req, res, next) => {
  const reqEditValid = aucv.adminUsrStatusEditVldtns(req);
  if (reqEditValid.flag) {
    const decodeData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValidation = aucv.tokenValidation(decodeData);
    if (tokenValidation.flag) {
      AdminUsersSrvc.AdminUserPwsdChange(req.body, decodeData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      const bResObj = tokenValidation.result;
      util.sendApiResponse(res, bResObj);
    }
  } else {
    const valResObj = reqEditValid.result;
    util.sendApiResponse(res, valResObj);
  }
}

module.exports = {
  createAdminUsers, getAdminUsers, getAdminUsersList, updateAdminUser, getAdminUserView, AdminUserStatusUpdate,
  AdminUserPwsdChange
};

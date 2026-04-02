/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const PinCodes = require('../schemas/Pincodes');
const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const pinCodesData = (reqBody, callback) => {
  const query = { _id: reqBody.zip }
  PinCodes.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/PinCodesDao.js.js at pinCodesData: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  })
}

module.exports = {
  pinCodesData
}
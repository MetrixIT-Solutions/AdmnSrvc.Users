/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const CustOffers = require('../schemas/CustOffers');
const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const createData = (data, callback) => {
  data.save().then((resObj) => {
    if(resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const cf = SetRes.createFailed({});
      callback(cf);
    }
  }).catch((error) => {
    logger.error('There was an Un-konwn Error occured in daos/CustOffersDao.js, at createData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

const getCustOfrsList = (query, reqBody, callback) => {
  let resultObj = { offersListCount: 0, offersList: [] };
  CustOffers.find(query).skip((reqBody.actPgNum - 1) * reqBody.rLimit).limit(reqBody.rLimit).sort({cDtStr: -1}).then((resObj) => {
    if (resObj && resObj.length > 0) {
      resultObj = { offersListCount: resObj.length, offersList: resObj };
      CustOffers.countDocuments(query).then((resultCount) => {
        if (resultCount) {
          resultObj = { offersListCount: resultCount, offersList: resObj };
          const result = SetRes.responseData(resultObj);
          callback(result);
        } else {
          const result = SetRes.noData(resultObj);
          callback(result);
        }
      }).catch((error) => {
        logger.error('Un-konwn Error in service/CustOffersDao.js, at getCustOfrsList:' + error);
        const err = SetRes.unKnownErr(resultObj);
        callback(err);
      });
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in daos/CustOffersDao.js, at getCustOfrsList:' + error);
    const err = SetRes.unKnownErr(resultObj);
    callback(err);
  });
}

const updateCustOfrs = (query, updateObj, callback) => {
  CustOffers.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/CustOffersDao.js.js at updateCustOfrs: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

const getCustOffersData = (query, callback) => {
  CustOffers.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const nf = SetRes.noData({});
      callback(nf);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/CustOffersDao.js.js at getCustOffersData: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

const getCustOffersList = (query, callback) => {
  CustOffers.find(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const nf = SetRes.noData({});
      callback(nf);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/CustOffersDao.js.js at getCustOffersList: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

const delCustOffersData = (query, callback) => {
  CustOffers.findOneAndDelete(query).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const nf = SetRes.noData({});
      callback(nf);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/CustOffersDao.js.js at delCustOffersData: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}
module.exports = {
  createData, getCustOfrsList, updateCustOfrs, getCustOffersData, getCustOffersList, delCustOffersData
}
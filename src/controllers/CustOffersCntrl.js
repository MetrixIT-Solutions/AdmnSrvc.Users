/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

// const cron = require('node-cron');

const CustOffersSrvc = require('../services/CustOffersSrvc');
const CustOffersVldn = require('./CustOffersVldn');

const token = require('../tokens');
const util = require('../lib/util');

//----------------------BEGIN ADMIN USER APIS----------------------//
const postCustOfrsCreate = (req, res, next) => {
  const vldn = CustOffersVldn.custOfrsVldn(req);
  if (vldn.flag) {
    const decodedData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValidation = CustOffersVldn.tokenValidation(decodedData);
    if (tokenValidation.flag) {
      CustOffersSrvc.postCustOfrsCreate(req.body, decodedData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      const tokenRes = tokenValidation.result;
      util.sendApiResponse(res, tokenRes);
    }
  } else {
    const reqRes = vldn.result;
    util.sendApiResponse(res, reqRes);
  }
}

const postCustOfrsList = (req, res) => {
  const vldRes = CustOffersVldn.postCustOfrsListVldn(req);
  if (vldRes.flag) {
    const tData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValid = CustOffersVldn.tokenValidation(tData);
    if (tokenValid.flag) {
      CustOffersSrvc.postCustOffersList(req.body, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tokenValid.result);
    }
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

const postCustOfrsUpdate = (req, res) => {
  const vldRes = CustOffersVldn.postCustOfrsUpdVldn(req);
  if (vldRes.flag) {
    const tData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValid = CustOffersVldn.tokenValidation(tData);
    if (tokenValid.flag) {
      CustOffersSrvc.postCustOfrsUpdate(req.body, tData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tokenValid.result);
    }
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

const postCustOfrsStsUpdate = (req, res) => {
  const vldRes = CustOffersVldn.postCustOfrsStsUpdVldn(req);
  if (vldRes.flag) {
    const tData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValid = CustOffersVldn.tokenValidation(tData);
    if (tokenValid.flag) {
      CustOffersSrvc.postCustOfrsStsUpdate(req.body, tData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tokenValid.result);
    }
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

const postCustOfrsView = (req, res) => {
  const vldRes = CustOffersVldn.postCustOfrsViewVldn(req);
  if (vldRes.flag) {
    const tData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tokenValid = CustOffersVldn.tokenValidation(tData);
    if (tokenValid.flag) {
      CustOffersSrvc.postCustOfrsView(req.body, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tokenValid.result);
    }
  } else {
    util.sendApiResponse(res, vldRes.result);
  }
}

// cron.schedule('0 1 * * *', () => {
//   CustOffersSrvc.setCustOfferClsd();
// });

module.exports = {
  postCustOfrsCreate, postCustOfrsList, postCustOfrsUpdate, postCustOfrsStsUpdate, postCustOfrsView
};

/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');

const tokenValidation = (tData) => {
  if (!tData) {
    const it = SetRes.tokenInvalid();
    return { flag: false, result: it };
  } else if (tData.isExpired) {
    const te = SetRes.tokenExpired();
    return { flag: false, result: te };
  } else {
    return { flag: true };
  }
}

const postCustOfrsListVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const te = SetRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!reqBody.actPgNum || !reqBody.rLimit) {
    const ad = SetRes.msdReqFields();
    return { flag: false, result: ad };
  } else {
    return { flag: true };
  }
}

const custOfrsVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!reqBody.oType || !reqBody.coupon || !reqBody.title || !reqBody.desc) {
    const ma = SetRes.mandatory();
    return { flag: false, result: ma };
  } else {
    return { flag: true };
  }
}

const postCustOfrsUpdVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!reqBody.id || !reqBody.oType || !reqBody.coupon || !reqBody.title || !reqBody.desc) {
    const ma = SetRes.mandatory();
    return { flag: false, result: ma };
  } else {
    return { flag: true };
  }
}


const postCustOfrsStsUpdVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!reqBody.id || !reqBody.oStatus) {
    const ma = SetRes.mandatory();
    return { flag: false, result: ma };
  } else {
    return { flag: true };
  }
}

const postCustOfrsViewVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!reqBody.id) {
    const ma = SetRes.mandatory();
    return { flag: false, result: ma };
  } else {
    return { flag: true };
  }
}
module.exports = {
  tokenValidation, custOfrsVldn, postCustOfrsListVldn, postCustOfrsUpdVldn, postCustOfrsStsUpdVldn, postCustOfrsViewVldn
};

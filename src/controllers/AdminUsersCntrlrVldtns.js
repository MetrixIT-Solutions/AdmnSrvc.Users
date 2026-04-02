/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
// const tokenType = 'VO Admin';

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

const listValidation = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!reqBody.actPgNum || !reqBody.rLimit) {
    const ma = SetRes.mandatory();
    return { flag: false, result: ma };
  } else {
    return { flag: true };
  }
}

const admnUsrCreateVldtns = (req) => {
  const reqBody = JSON.parse(req.body.userData);
  if (!req.headers.infadatoken) {
    const tokenResult = SetRes.tokenRequired();
    return { flag: false, result: tokenResult };
  } else {
    const data = userValidData(reqBody);
    if (!data) {
      const mandatoryResult = SetRes.mandatory();
      return { flag: false, result: mandatoryResult };
    } else {
      return { flag: true };
    }
  }
}

const adminUsrEditVldtns = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tokenResult = SetRes.tokenRequired();
    return { flag: false, result: tokenResult };
  } else {
    const data = userEditData(reqBody);
    if (!req.params.recordId || !data) {
      const msId = SetRes.mandatory();
      return { flag: false, result: msId };
    } else {
      return { flag: true };
    }
  }
}

const adminUsrStatusEditVldtns = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tokenResult = SetRes.tokenRequired();
    return { flag: false, result: tokenResult };
  } else {
    if (!reqBody.recordId) {
      const msId = SetRes.mandatory();
      return { flag: false, result: msId };
    } else {
      return { flag: true };
    }
  }
}

const getAdminUserView = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!req.params.recordId) {
    const ma = SetRes.mandatory();
    return { flag: false, result: ma };
  } else {
    return { flag: true };
  }
}

module.exports = {
  tokenValidation, listValidation, admnUsrCreateVldtns, adminUsrEditVldtns, getAdminUserView, adminUsrStatusEditVldtns
};

const userValidData = (reqBody) => {
  if (reqBody.fullName && reqBody.shortName && reqBody.userId && reqBody.primaryType && reqBody.primary
    && reqBody.status && reqBody.userType && reqBody.userRole
  ) {
    return true;
  } else {
    return false;
  }
}

const userEditData = (reqBody) => {
  if (reqBody.fullName && reqBody.shortName && reqBody.emailId && reqBody.userId && reqBody.primaryType && reqBody.primary
    && reqBody.status && reqBody.userType && reqBody.userRole
  ) {
    return true;
  } else {
    return false;
  }
}
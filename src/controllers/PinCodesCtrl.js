/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const PinCodesSrvc = require('../services/PinCodesSrvc');
const util = require('../lib/util');
const v = require('../schemas/Pincodes')
const pinCodesCtrl = (req, res) => {
  PinCodesSrvc.pinCodesData(req.params, (resObj) => {
    util.sendApiResponse(res, resObj);
  });
}

module.exports = {
  pinCodesCtrl
}
/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const PinCodesCtrl = require('../../controllers/PinCodesCtrl');

module.exports.controller = (app, passport) => {
  
  app.get('/kmv/pincodes/data/:zip', (req, res, next) => PinCodesCtrl.pinCodesCtrl(req, res, next, passport));
  
}
/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const CustOffersCntrl = require('../../controllers/CustOffersCntrl');

module.exports.controller = (app, passport) => {

  app.post('/inf365/cust/offers/create', CustOffersCntrl.postCustOfrsCreate);
  app.post('/inf365/cust/offers/list', CustOffersCntrl.postCustOfrsList);
  app.post('/inf365/cust/offers/update', CustOffersCntrl.postCustOfrsUpdate);
  app.post('/inf365/cust/offers/status/update', CustOffersCntrl.postCustOfrsStsUpdate);
  app.post('/inf365/cust/offers/view', CustOffersCntrl.postCustOfrsView);
};

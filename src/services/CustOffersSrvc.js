/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const CustOffers = require('../schemas/CustOffers');
const CustOffersClsd = require('../schemas/CustOffersClsd');
const CustOffersDaoImpl = require('../daosimplements/CustOffersDaoImpl');
const CustOffersDao = require('../daos/CustOffersDao');

const postCustOfrsCreate = (reqBody, tokenData, callback) => {
  const cObj = CustOffersDaoImpl.setCustOffersData(reqBody, tokenData);
  const data = new CustOffers(cObj);
  CustOffersDao.createData(data, callback)
}

const postCustOffersList = (reqBody, callback) => {
  const qry = CustOffersDaoImpl.custOfrsQry(reqBody);
  CustOffersDao.getCustOfrsList(qry, reqBody, callback);
}

const postCustOfrsUpdate = (reqBody, tokenData, callback) => {
  const qry = CustOffersDaoImpl.custOfrViewQry(reqBody.id);
  const updObj = CustOffersDaoImpl.setCustUpdateObj(reqBody, tokenData);
  CustOffersDao.updateCustOfrs(qry, updObj, callback);
}

const postCustOfrsStsUpdate = (reqBody, tokenData, callback) => {
  const qry = CustOffersDaoImpl.custOfrViewQry(reqBody.id);
  const updObj = CustOffersDaoImpl.setCustStsUpdateObj(reqBody, tokenData);
  CustOffersDao.updateCustOfrs(qry, updObj, callback);
}

const postCustOfrsView = (reqBody, callback) => {
  const qry = CustOffersDaoImpl.custOfrViewQry(reqBody.id);
  CustOffersDao.getCustOffersData(qry, callback);
}

const setCustOfferClsd = () => {
 const clsdQry = CustOffersDaoImpl.custOfrListQry();
 custOfrsClsd(clsdQry);
}

module.exports = {
  postCustOfrsCreate, postCustOffersList, postCustOfrsUpdate, postCustOfrsStsUpdate, postCustOfrsView, setCustOfferClsd
};

const custOfrsClsd = (qry) => {
  CustOffersDao.getCustOffersList(qry, resObj => {
    resObj.status == '200' && removeExpOffer(resObj.resData.result, 0);
  });
}

const removeExpOffer = (arrData, i) => {
  if (i < arrData.length) {
    const data = arrData[i];
    const qry = CustOffersDaoImpl.custOfrViewQry(data._id);
    CustOffersDao.delCustOffersData(qry, resObj => {
      if (resObj.status == '200') {
      const custClsdObj = CustOffersDaoImpl.setCustOfrsClsdData(data);
      const crtObj = new CustOffersClsd(custClsdObj);
      CustOffersDao.createData(crtObj, crtRes => {});
      removeExpOffer(arrData, i+1);
      }
    });
  } else {
    const inacQry = CustOffersDaoImpl.custOfrInctvQry();
    custOfrsClsd(inacQry);
  }
}

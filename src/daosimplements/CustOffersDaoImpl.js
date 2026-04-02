/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var {v4: uuidv4} = require('uuid');
var moment = require('moment');

const CommonSrvc = require('../services/CommonSrvc');

const setCustOffersData = (reqBody, tData) => {
  const ofrsData = setOfrsData(reqBody, tData);
  const usrData = setUsrData(tData);
  return {...ofrsData, ...usrData}
}

const custOfrsQry = (reqBody) => {
  return { delFlag: false,  $or: [
    { 'oType': { $regex: reqBody.searchStr, $options: 'i' } },
    { 'oStatus': { $regex: reqBody.searchStr, $options: 'i' } }
  ]};
}

const custOfrViewQry = (id) => {
  return {delFlag: false,  _id: id}
}

const setCustUpdateObj = (reqBody, tData) => {
  return setOfrsData(reqBody, tData);
}

const setCustStsUpdateObj = (reqBody, tData) => {
  const currentDt = CommonSrvc.currUTCObj();
  return {
    oStatus: reqBody.oStatus,
    uuType: 'Admin',
    uUser: tData.iss,
    uuName: tData.pn,
    uDtTm: currentDt.currUTCDtTm,
    uDtStr: currentDt.currUTCDtTmStr,
    uDtNum: currentDt.currUTCDtTmNum,
  }
}
const custOfrListQry = () => {
  const cDt = moment().format('YYYY-MM-DD');
  return { delFlag: false, eDtStr: {$lt: cDt}};
}

const setCustOfrsClsdData = (data) => {
 return getCustOfrsClsdData(data)
}

const custOfrInctvQry = () => {
  const cDt =  moment().subtract(30, 'days').valueOf();
  return { delFlag: false, oStatus: "Inactive", uDtNum: {$lte: cDt}};
}
module.exports = {
  setCustOffersData, custOfrsQry, custOfrViewQry, setCustUpdateObj, setCustStsUpdateObj, custOfrListQry, setCustOfrsClsdData,
  custOfrInctvQry
};
  
  const setOfrsData = (reqBody, tData) => {
    const currentDt = CommonSrvc.currUTCObj();
    return {
      oType: reqBody.oType,
      coupon: reqBody.coupon,
      title: reqBody.title,
      desc: reqBody.desc,
      dp: parseInt(reqBody.dp) || 0,
      amount: parseInt(reqBody.amount) || 0,
      sDt: reqBody.sDtStr,
      sDtStr: reqBody.sDtStr,
      eDt: reqBody.eDtStr,
      eDtStr: reqBody.eDtStr,
      oStatus: reqBody.oStatus,
      uuType: 'Admin',
      uUser: tData.iss,
      uuName: tData.pn,
      uDtTm: currentDt.currUTCDtTm,
      uDtStr: currentDt.currUTCDtTmStr,
      uDtNum: currentDt.currUTCDtTmNum,
  
    }
  }

const setUsrData = (tData) => {
  const currentDt = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),
    cuType: 'Admin',
    cUser: tData.iss,
    cuName: tData.pn,
    cDtTm: currentDt.currUTCDtTm,
    cDtStr: currentDt.currUTCDtTmStr,
    cDtNum: currentDt.currUTCDtTmNum,
  }
}

const getCustOfrsClsdData = (data) => {
  const currentDt = CommonSrvc.currUTCObj();
  return {
    _id: data._id,
    oType: data.oType,
    coupon: data.coupon,
    title: data.title,
    desc: data.desc,
    dp: data.dp|| 0,
    amount: data.amount || 0,
    sDt: data.sDtStr,
    sDtStr: data.sDtStr,
    eDt: data.eDtStr,
    eDtStr: data.eDtStr,
    oStatus: data.oStatus,
    cuType: 'Admin',
    cUser: data.cUser,
    cuName: data.cuName,
    cDtTm: currentDt.currUTCDtTm,
    cDtStr: currentDt.currUTCDtTmStr,
    cDtNum: currentDt.currUTCDtTmNum,
    uuType: 'Admin',
    uUser: data.uUser,
    uuName: data.uuName,
    uDtTm: currentDt.currUTCDtTm,
    uDtStr: currentDt.currUTCDtTmStr,
    uDtNum: currentDt.currUTCDtTmNum,

  }
}


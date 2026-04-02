/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection);
const Schema = mongoose.Schema;

// --- Begin: Customers Offers Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  oType: {type: String, required: true}, // General, Student, Itserve
  coupon: {type: String, required: true}, // Coupon
  title: {type: String, required: true}, // Offer Title
  desc: {type: String, required: true}, // Offer Description
  dp: {type: Number, required: false}, // Discount in percentage(10%)
  amount: {type: Number, required: false}, // Offer Amount
  sDt: {type: Date, required: false}, // Offer Start Date - Format = YYYY-MM-DD
  sDtStr: {type: String, required: false}, // Offer Start Date - Format = YYYY-MM-DD
  eDt: {type: Date, required: false}, // Offer End Date - Format = YYYY-MM-DD
  eDtStr: {type: String, required: false}, // Offer End Date - Format = YYYY-MM-DD
  oStatus: {type: String, required: true}, // Offer Status: Active, Inactive

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuType: {type: String, required: true}, // Created User Type: Customer, Admin
  cUser: {type: String, required: true}, // Created Users._id
  cuName: {type: String, required: true}, // Created Users.name
  cDtTm: {type: Date, required: true}, // Date & Time - Format = YYYY-MM-DD HH:mm:ss
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuType: {type: String, required: true}, // Updated User Type: Customer, Admin
  uUser: {type: String, required: true}, // Updated Users._id
  uuName: {type: String, required: true}, // Updated Users.name
  uDtTm: {type: Date, required: true}, // Date & Time - Format = YYYY-MM-DD HH:mm:ss
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
}, {collection: config.collCustsOffersClsd});

schema.index({'$**': 'text'});
// schema.index({oType: 1, title: 1, desc: 1}, {unique: true});
schema.index({branch: 1, delFlag: -1, oStatus: 1, oType: 1});
schema.index({cDtTm: -1, cDtStr: -1, uDtTm: -1, uDtStr: -1});

module.exports = mongoose.model(config.collCustsOffersClsd, schema);
// --- End: Customers Offers Schema --- //

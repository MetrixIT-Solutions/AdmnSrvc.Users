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

// --- Begin: Vendors Admin Users Closed Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  idSeq: {
    seq: {type: String, required: true}, // Country, State and Dist Code and Year(2022) Moth(10) Day(10)
    desamCode: {type: String, required: true}, // Country Code: IND
    rastrCode: {type: String, required: true}, // TS
    year: {type: Number, required: true},
    month: {type: Number, required: true},
    day: {type: Number, required: true}
  },

  pName: {type: String, required: false, trim: true}, // Purti Peru - Full Name
  mName: {type: String, required: false, trim: true}, // Muddu Name - Short Name
  mobCc: {type: String, required: false}, // cc - Country Code: +91
  mobNum: {type: String, required: false}, // Mobile Number
  mobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  emID: {type: String, required: false, trim: true}, // Email ID
  refUID: {type: String, required: true}, // Reference Unique ID
  refUIDClsd: {type: String, index: true, unique: true, required: true}, // Reference Unique ID
  myPrimary: {type: String, required: true}, // Mobile Number or Email
  myPrimaryClsd: {type: String, index: true, unique: true, required: true}, // Mobile Number or Email
  mpType: {type: String, required: true}, // My Primary Type:  Email or Mobile
  mpVerifyFlag: {type: Boolean, default: false},
  altMobCc: {type: String, required: false}, // cc - Country Code
  altMobNum: {type: String, required: false},
  altMobCcNum: {type: String, required: false},
  altEmID: {type: String, required: false, trim: true},
  ptRoju: {type: String, required: false}, // Puttina Roju - Date of Birth - Format = YYYY-MM-DD
  lingam: {type: String, required: false}, // Gender

  uHoda: {type: String, required: true}, // User Status: Active, Inactive(Contact Support), Hold(24Hrs), Blocked(1Hr)
  uRakam: {type: String, required: true}, // User Type: App Owner, Accounting, VC Support, Vendor Support, Vendor Onboarding, etc...
  uPatra: {type: String, required: true}, // User Role: Super Admin(App Owner), Admin, Manager, Lead, Executive
  uStayi: {type: String, required: false}, // User Designation: 
  mPin: {type: String, required: false},
  mPinLav: {type: String, required: false}, // Lav(Lavanam) - Salt
  logPswd: {type: String, required: false},
  logPswdLav: {type: String, required: false}, // Lav(Lavanam) - Salt
  otp: {type: String, required: false},
  otpLav: {type: String, required: false}, // Lav(Lavanam) - Salt

  pIcon: {type: String, required: false}, // Profile Icon
  piActualName: {type: String, required: false},
  piPath: {type: String, required: false},
  bgPic: {type: String, required: false},
  bgPicActualName: {type: String, required: false},
  bgPicPath: {type: String, required: false},

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuType: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true, trim: true}, // Created Users._id
  cuName: {type: String, required: true}, // Created Users.pName
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuType: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true, trim: true}, // Updated Users._id
  uuName: {type: String, required: true}, // Updated Users.pName
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
}, {collection: config.collAdminUsersClsd});

schema.index({mobCcNum: 1, emID: 1, idSeq: 1});
schema.index({delFlag: 1, uHoda: 1, cDtNum: -1, uDtNum: -1});

module.exports = mongoose.model(config.collAdminUsersClsd, schema);
// --- End: Admin Users Closed Schema --- //

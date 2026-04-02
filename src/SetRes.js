/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const apiServerStatus = () => {
  return {httpStatus: 200, status: '200', resData: {message: 'IndiFly365 Admin - Admin Users API service is running'}};
}
const unKnownErr = (result) => {
  return {httpStatus: 500, status: '199', resData: {message: '500 - Unknown Error', result}};
}
const noData = (result) => {
  return {httpStatus: 400, status: '204', resData: {message: '204 - No Data Found', result}};
}
const tokenRequired = () => {
  return { httpStatus: 400, status: '192', resData: { message: 'Token is required' } };
}
const mandatory = () => {
  return { httpStatus: 400, status: '197', resData: { message: 'Provide required field(s) data' } };
}
const tokenInvalid = () => {
  return { httpStatus: 500, status: '191', resData: { message: 'Invalid Token' } };
}
const tokenExpired = () => {
  return { httpStatus: 400, status: '190', resData: { message: 'Token Expired' } };
}
const invalidAccess = () => {
  return { httpStatus: 400, status: '193', resData: { message: 'You do not have access' } };
}
const responseData = (result) => {
  return {httpStatus: 200, status: '200', resData: {message: 'Success', result}};
}

const loginSuccess = (result) => {
  return {httpStatus: 200, status: '200', resData: {message: 'Login Success', result}};
}
const invalidCredentials = (message) => {
  return {httpStatus: 400, status: '100', resData: {message}};
}
const accBlocked = () => {
  return {httpStatus: 400, status: '150', resData: {message: 'Your account is blocked, try after 1 hour'}};
}
const accHold = () => {
  return {httpStatus: 400, status: '151', resData: {message: 'Your account is on hold, try after 24 hours'}};
}
const accInactive = () => {
  return {httpStatus: 400, status: '152', resData: {message: 'Your account is inactive, contact management'}};
}
const invalid = () => {
  return {httpStatus: 400, status: '100', resData: {message: 'Invalid credentials'}};
}

const createFailed = (result) => {
  return {httpStatus: 400, status: '196', resData: {message: 'Create Failed', result}};
}
const msdReqFields = () => {
  return {httpStatus: 400, status: '197', resData: {message: 'Provide Mandatory Fields Data'}};
}
const invalidToken = () => {
  return {httpStatus: 500, status: '191', resData: {message: 'Invalid Token'}};
}
const accessDenied = () => {
  return {httpStatus: 500, status: '193', resData: {message: 'You do not have an access to do this action'}};
}
const updateFailed = (result) => {
  return {httpStatus: 400, status: '195', resData: {message: 'Update Failed', result}};
}

module.exports = {
  apiServerStatus, unKnownErr, noData, 
  tokenRequired, mandatory, tokenInvalid,
  tokenExpired, invalidAccess,  responseData, loginSuccess, invalidCredentials,
  accBlocked, accHold, accInactive, invalid, createFailed, msdReqFields, invalidToken, accessDenied, updateFailed
}

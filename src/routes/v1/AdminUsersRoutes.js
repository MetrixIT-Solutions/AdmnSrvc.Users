/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const AdminUsersCntrlr = require('../../controllers/AdminUsersCntrlr');

module.exports.controller = (app) => {
  
  app.post('/inf365/admin/users/list', AdminUsersCntrlr.getAdminUsersList);
  app.post('/inf365/admin/user/create', AdminUsersCntrlr.createAdminUsers);
  app.put('/inf365/admin/user/update/:recordId', AdminUsersCntrlr.updateAdminUser);
  app.post('/inf365/admin/user/view/:recordId', AdminUsersCntrlr.getAdminUserView);
  app.put('/inf365/admin/user/status/update', AdminUsersCntrlr.AdminUserStatusUpdate);
  app.put('/inf365/admin/user/password/update', AdminUsersCntrlr.AdminUserPwsdChange);

  app.post('/inf365/admin/users', AdminUsersCntrlr.getAdminUsers);
};

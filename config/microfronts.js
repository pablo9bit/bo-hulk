module.exports = {
  remoteList: [], //example: [example]
  permissionsByAPIs: [
    { route: 'get-data', permission: 'bo.avengers.hulk' },
    { route: 'get-exceptions', permission: 'bo.avengers.hulk' },
    { route: 'set-exception', permission: 'bo.avengers.hulk#set-exception', method: 'POST' },
    { route: 'menu', permission: 'bo.avengers.hulk' },
  ],
  permissionOfModule: 'bo.averangers.hulk',
};


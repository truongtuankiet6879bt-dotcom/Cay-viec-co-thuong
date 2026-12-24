self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(a=>a[0]?a[0].focus():clients.openWindow('./')))});

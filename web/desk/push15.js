self.addEventListener('push',event=>event.waitUntil(self.registration.showNotification('مجتمع ضامن',{body:'لديك تحديث جديد. افتح مركز الإشعارات للاطلاع عليه.',icon:'/logo.svg',tag:'damen-network'})))
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil(self.clients.openWindow('/desk/#community/alerts'))
})

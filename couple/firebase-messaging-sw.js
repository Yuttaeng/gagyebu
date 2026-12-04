self.addEventListener('notificationclick',function(e){
  e.notification.close();e.stopImmediatePropagation();
  var url='https://yuttaeng.github.io/gagyebu/couple/';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf('/gagyebu/couple/')>=0&&'focus' in cs[i])return cs[i].focus()}
    return clients.openWindow(url)}));
});
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyAUGvt4iNcnWPJ4dfwWCTRBWraZ7V6MER8",authDomain:"gagyebu-eaf94.firebaseapp.com",projectId:"gagyebu-eaf94",messagingSenderId:"1006560039380",appId:"1:1006560039380:web:4a6bcb5d505fc7875a4641"});
const messaging=firebase.messaging();


setTimeout(function(){
   document.addEventListener("deviceready", onDeviceReady, false);

 }, 3000);

function onDeviceReady(){
  document.addEventListener("backbutton", backbuttonhandover, false);
}
function backbuttonhandover() {
  $('#ongoback').click();
  return false;
}

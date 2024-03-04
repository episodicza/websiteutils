

function initiateCall() { setTimeout(function(){ initialize(document, "freshchat-js-sdk") }, 5000) } window.addEventListener ? window.addEventListener("load", initiateCall, !1) : window.attachEvent("load", initiateCall, !1);
//-----

function initFreshChat() {
    window.fcWidget.init({
        token: "4bd89393-07b4-4672-8236-19b7cb7dc46c",
        host: "https://wchat.freshchat.com"
    });
}
function initialize(i, t) { 
    var e; 
    i.getElementById(t) ? initFreshChat() : ((e = i.createElement("script")).id = t, e.async = true, e.src = "https://wchat.freshchat.com/js/widget.js", e.onload = initFreshChat, i.head.appendChild(e)) 
} 
function initiateCall() {
     setTimeout(function(){ initialize(document, "freshchat-js-sdk") }, 2000) 
} 
window.addEventListener ? window.addEventListener("load", initiateCall, !1) : window.attachEvent("load", initiateCall, !1);

//-----

function initFreshChat() {
    window.fcWidget.init({
      token: "WEB_CHAT_TOKEN",
      host: "WEB_CHAT_HOST"
    });
}

(function(d, id) {
    var fcJS;
    if (d.getElementById(id)) {
        initFreshChat();
        return;
    }
    fcJS = d.createElement('script');
    fcJS.id = id;
    fcJS.async = true;
    fcJS.src = 'https://wchat.freshchat.com/js/widget.js';
    fcJS.onload = initFreshChat;
    d.head.appendChild(fcJS);
}(document, 'freshchat-js-sdk'));
"""Stands in for the phone. The page gets Capacitor's own bridge script, exactly as on a device, and a pretend native side that notes what it's
asked and answers. What was asked: calls(page). What the app keeps outside the web view lives in sessionStorage here, so that clearing
localStorage is what an iPhone does when it runs short of space."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); MODS = os.path.join(HERE, '..', 'node_modules', '@capacitor')
BRIDGE = {'ios': 'ios/Sources/Capacitor/assets/native-bridge.js', 'android': 'android/capacitor/src/main/assets/native-bridge.js'}
PLUGINS = {
    'App': ['getInfo', 'getState', 'getLaunchUrl', 'minimizeApp', 'exitApp', 'toggleBackButtonHandler'], 'Haptics': ['impact', 'notification', 'vibrate', 'selectionStart', 'selectionChanged', 'selectionEnd'],
    'Share': ['canShare', 'share'], 'SplashScreen': ['show', 'hide'], 'Preferences': ['get', 'set', 'remove', 'clear', 'keys'], 'Filesystem': ['writeFile', 'getUri', 'deleteFile'],
    'Look': ['set'], 'SystemBars': ['setStyle', 'getStyle', 'show', 'hide', 'setAnimation'], 'PushNotifications': ['checkPermissions', 'requestPermissions', 'register', 'unregister'], 'StatusBar': ['setStyle'], 'Keyboard': ['show', 'hide']}
JS = """(() => {
  if (window.top !== window) return;
  const OS = %(os)s, PLUGINS = %(plugins)s, KEEP = '__native';
  const kept = () => JSON.parse(sessionStorage.getItem(KEEP) || '{"calls":[],"prefs":{}}'), put = k => sessionStorage.setItem(KEEP, JSON.stringify(k));
  const ears = {};   // listeners: {plugin/event: [callback id]}
  const send = r => setTimeout(() => { if (OS === 'ios') window.Capacitor.fromNative(r); else window.androidBridge.onmessage({data: JSON.stringify(r)}); }, 1);
  const answers = {
    'App.getInfo': () => ({name: 'Corkboard', id: 'games.corkboard.app', version: '0.1', build: '1'}),
    'Preferences.get': o => ({value: o.key in kept().prefs ? kept().prefs[o.key] : null}),
    'Preferences.set': o => { const k = kept(); k.prefs[o.key] = o.value; put(k); },
    'Filesystem.writeFile': o => ({uri: `file:///cache/${o.path}`}),
    'Share.share': () => ({activityType: 'com.apple.UIKit.activity.Message'})
  };
  function hear(m) {
    if (m.type && m.type !== 'message') return;
    const {callbackId, pluginId, methodName, options} = m, name = `${pluginId}.${methodName}`;
    if (pluginId !== 'Console' && methodName !== 'addListener') { const k = kept(); k.calls.push([name, options, Math.round(performance.now())]); k.calls = k.calls.slice(-400); put(k); }
    // The link that the app was started with is kept until somebody asks for it, and then sent straight away
    if (methodName === 'addListener' && options.eventName === 'appUrlOpen' && %(launch)s && !sessionStorage.getItem('__launched')) { sessionStorage.setItem('__launched', '1'); send({callbackId, pluginId, methodName, success: true, save: true, data: {url: %(launch)s}}); }
    if (methodName === 'addListener') { (ears[`${pluginId}/${options.eventName}`] = ears[`${pluginId}/${options.eventName}`] || []).push(callbackId); return; }
    if (callbackId === '-1') return;
    const fn = answers[name];
    send({callbackId, pluginId, methodName, success: true, save: false, data: fn ? fn(options || {}) : undefined});
  }
  window.__event = (plugin, event, data) => (ears[`${plugin}/${event}`] || []).forEach(callbackId => send({callbackId, pluginId: plugin, methodName: 'addListener', success: true, save: true, data}));
  window.Capacitor = {DEBUG: false, isLoggingEnabled: false, Plugins: {}};
  window.WEBVIEW_SERVER_URL = location.origin;
  if (OS === 'ios') window.webkit = {messageHandlers: {bridge: {postMessage: hear}}}; else window.androidBridge = {postMessage: s => hear(JSON.parse(s)), onmessage: null};
  %(bridge)s
  window.Capacitor.PluginHeaders = Object.entries(PLUGINS).map(([name, list]) => ({name, methods: [...list.map(n => ({name: n, rtype: 'promise'})), {name: 'addListener'}, {name: 'removeListener'}, {name: 'removeAllListeners', rtype: 'promise'}, {name: 'checkPermissions', rtype: 'promise'}, {name: 'requestPermissions', rtype: 'promise'}]}));
})();"""


def script(os_name, launch=None): return JS % {'os': json.dumps(os_name), 'launch': json.dumps(launch), 'plugins': json.dumps(PLUGINS), 'bridge': open(os.path.join(MODS, BRIDGE[os_name]), encoding='utf-8').read()}
def calls(p, name=None): return [c for c in p.evaluate("() => JSON.parse(sessionStorage.getItem('__native') || '{\"calls\":[]}').calls") if not name or c[0].startswith(name)]
def forget(p): p.evaluate("() => { const k = JSON.parse(sessionStorage.getItem('__native') || '{\"calls\":[],\"prefs\":{}}'); k.calls = []; sessionStorage.setItem('__native', JSON.stringify(k)); }")
def event(p, plugin, name, data=None): p.evaluate("([a, b, c]) => __event(a, b, c)", [plugin, name, data or {}])

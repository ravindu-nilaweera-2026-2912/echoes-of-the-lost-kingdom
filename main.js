const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1280,height:720,useContentSize:true,autoHideMenuBar:true,backgroundColor:'#071a1c'});w.loadFile('index.html')});
app.on('window-all-closed',()=>app.quit());

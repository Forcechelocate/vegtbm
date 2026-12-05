// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { WebSocketServer } from 'ws';
import { UserManager } from './UserManager';

const wss = new WebSocketServer({
    port:3001
});

wss.on('connection',(ws)=>{
    UserManager.getInstance().addUser(ws);
})
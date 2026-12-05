// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Client } from "pg";


const client = new Client({
    user:'your_user',
    host: 'localhost',
    database: 'my_database',
    password:"your_password",
    port: 5432,
})
client.connect();

async function refreshViews(){
    await client.query('REFRESH MATERIALIZED VIEW Klines_1m');
    await client.query('REFRESH MATERIALIZED VIEW klines_1h');
    await client.query('REFRESH MATERIALIZED VIEW klines_1w');

    console.log("Materialized views refreshed successfully");


}
refreshViews().catch(console.error);

setInterval(()=>{
    refreshViews()
},1000 * 10);
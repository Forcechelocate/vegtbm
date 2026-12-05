// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh


export type TickerUpdateMessage = 
{
    type: "ticker",
    data: {
        c?: string,
        h?: string,
        l?: string,
        v?: string,
        V?: string,
        s?: string,
        id: number,
        e: "ticker"
    }
}

export type DepthUpdateMessage ={
    type: "depth",
    data:{
        b?: [string, string][],
        a?: [string, string][],
        id: number,
        e: "depth"
    }
}


export type OutgoingMessage= TickerUpdateMessage | DepthUpdateMessage;
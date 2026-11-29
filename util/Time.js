import { Vector3 } from "../vectors/Vector3.js";
import { MUtil } from "./MathUtil.js";

export const Time = {
    deltaTime: 0,
    
    // 1000ms
    LerpOverTime(a,b, funcs, time){
        funcs.start();
        let timeLeft = time;
        const increments = 1000;
        let t = 0;

        const v = Vector3.zero();

        const invoker = setInterval(() => {
            t+=(time/increments/1000)
            if(t>1)t=1;
            console.log(t);

            if(typeof(v)===typeof(Vector3.zero())){
                v.x = MUtil.lerp(a.x, b.x, t);
                v.y = MUtil.lerp(a.y, b.y, t);
                v.z = MUtil.lerp(a.z, b.z, t);
            }
            
            funcs.set(v);

            if(t>=1) clearInterval(invoker);
        }, time/increments*Time.deltaTime)

        funcs.end();
    }
}
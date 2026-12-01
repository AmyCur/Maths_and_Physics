import { TransObject } from "../game_objects/TransObject.js";
import { Global } from "../util/Global.js";
import { Vector3 } from "../vectors/Vector3.js";

export class Light extends TransObject {

    constructor(light) {
        super({
            transform: light.transform,
            components: {},
            properties: {},
            velocity: Vector3.zero()
        })
        this.color = [1, 1, 1];
    }

    toShader() {
        const gl = Global.gl;
        const program=Global.programInfo;

        gl.useProgram(program.program);

        // Light vectors
        gl.uniform3fv(program.uniformLocations.uLightPosition, this.transform.position.ToArray());  
        gl.uniform3fv(program.uniformLocations.uLightColor, this.color);
    }
}
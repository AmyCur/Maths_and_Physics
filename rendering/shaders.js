import { Global } from "../util/Global.js";

const vsSource = `
    attribute vec4 aVertexPosition;
    attribute vec2 aTextureCoord;

    uniform mat4 uModelViewMatrix;
    uniform mat4 uProjectionMatrix;
    uniform mat4 modelMatrix;

    uniform vec4 position;
    uniform vec4 scale;

    varying highp vec2 vTextureCoord;
    void main(void) {
        vTextureCoord = aTextureCoord;
        gl_Position = uProjectionMatrix * uModelViewMatrix * modelMatrix  * aVertexPosition;
    }
`;

const fsSource = `
    varying highp vec2 vTextureCoord;
    uniform sampler2D uTexture;
    uniform lowp float uHealth;
    uniform lowp float uDepth;
  
    
    void DarkenByDepth(inout highp vec4 tc){
        tc = vec4(
            mix(tc.r, 0.0, uDepth),
            mix(tc.g, 0.0, uDepth),
            mix(tc.b, 0.0, uDepth),
            tc.a
        );
    }

    void ApplyDamageColor(inout highp vec4 tc){
        tc=vec4(
            tc.r,
            mix(0.0, tc.g,  uHealth),
            mix(0.0, tc.b,  uHealth),           
            tc.a
        );
    }

    void main(void) {
        highp vec4 tc = texture2D(uTexture, vTextureCoord);
        
        ApplyDamageColor(tc);
        DarkenByDepth(tc);

        gl_FragColor = tc;
    }
  `;

export function initShaderProgram() {
    const vertexShader = loadShader( Global.gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader( Global.gl.FRAGMENT_SHADER, fsSource);

    // Create the shader program

    const shaderProgram = Global.gl.createProgram();
    Global.gl.attachShader(shaderProgram, vertexShader);
    Global.gl.attachShader(shaderProgram, fragmentShader);
    Global.gl.linkProgram(shaderProgram);

    // If creating the shader program failed, alert

    if (!Global.gl.getProgramParameter(shaderProgram, Global.gl.LINK_STATUS)) {
        console.warn(
            `Unable to initialize the shader program: ${Global.gl.getProgramInfoLog(
                shaderProgram,
            )}`,
        );
        return null;
    }

    return shaderProgram;
}

//
// creates a shader of the given type, uploads the source and
// compiles it.
//



function loadShader(type, source) {
    const shader = Global.gl.createShader(type);

    // Send the source to the shader object

    Global.gl.shaderSource(shader, source);

    // Compile the shader program

    Global.gl.compileShader(shader);

    // See if it compiled successfully

    if (!Global.gl.getShaderParameter(shader, Global.gl.COMPILE_STATUS)) {
        console.warn(
            `An error occurred compiling the shaders: ${Global.gl.getShaderInfoLog(shader)}`,
        );
        Global.gl.deleteShader(shader);
        return null;
    }

    return shader;
}
import { Global } from "../util/Global.js";

const vsSource = `#version 300 es
    in vec4 aVertexPosition;
    in vec2 aTextureCoord;
    in highp vec3 aNormal;

    uniform mat4 uModelViewMatrix;
    uniform mat4 uProjectionMatrix;
    uniform mat4 modelMatrix;

    in highp vec3 aPosition;
    out highp vec3 vPosition;
    
    out highp vec3 vNormal;

    out highp vec2 vTextureCoord;

    void main(void) {
        vNormal = normalize(mat3(transpose(inverse(modelMatrix))) * aNormal);
        vTextureCoord = aTextureCoord;
        vPosition = vec3(modelMatrix * vec4(aPosition, 1.0));
        gl_Position = uProjectionMatrix * uModelViewMatrix * modelMatrix  * aVertexPosition;
    }
`;

const fsSource = `#version 300 es
    in highp vec2 vTextureCoord;
    in highp vec3 vNormal;
    in highp vec3 vPosition;

    uniform sampler2D uTexture;
    uniform lowp float uHealth;
    uniform lowp float uDepth;
    

    uniform highp vec3 uLightPosition;
    uniform lowp vec3 uLightColor;

    uniform highp float uKd;

    out highp vec4 fragColor;
   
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

    void ApplyLight(inout highp vec4 tc){
        highp vec3 N = normalize(vNormal);
        highp vec3 L = normalize(uLightPosition - vPosition);
        highp float diff = max(dot(N, L), 0.0);
        highp vec3 diffuse = 3.0 * diff * uLightColor * tc.rgb;
        tc = vec4(diffuse, tc.a);
    }

    void main(void) {
        highp vec4 tc = texture(uTexture, vTextureCoord);
       
        ApplyLight(tc);
        ApplyDamageColor(tc);
        // DarkenByDepth(tc);

        fragColor = tc;
    }
  `;

export function initShaderProgram() {
    const vertexShader = loadShader(Global.gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(Global.gl.FRAGMENT_SHADER, fsSource);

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

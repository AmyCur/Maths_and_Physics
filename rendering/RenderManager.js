import { input } from "../input/input.js";
import { initShaderProgram } from "./shaders.js";
import { player } from "../game_objects/Player.js";
import { camera } from "../game_objects/camera.js";
import { Mat4 } from "../vectors/Mat4.js";
import { objects } from "../game_objects/Objects.js";
import { GenerateStaticMeshs } from "./RenderingHack.js";
import { Transform } from "../game_objects/Transform.js";
import { MathUtil, MUtil } from "../util/MathUtil.js";
import { VectorUtil } from "../util/VectorUtil.js";
import { Vector3 } from "../vectors/Vector3.js";
import { EController, EnemyManager } from "../enemies/EnemyManager.js";
import { MeshCreator } from "./MeshCreator.js";
import { BoxCollider } from "../game_objects/Colliders.js";
import { textures } from "./Textures.js";
import { Global } from "../util/Global.js";
import { Random } from "../util/Random.js";
import { Light } from "./Light.js";

//#region Initialisation


function ReadyScene() {
    Global.gl.clearColor(0.0, 0.0, 0.0, 1.0); // Clear to black, fully opaque
    Global.gl.clearDepth(1.0); // Clear everything
    Global.gl.enable(Global.gl.DEPTH_TEST); // Enable depth testing
    Global.gl.depthFunc(Global.gl.LEQUAL); // Near things obscure far things

    // Clear the canvas before we start drawing on it.

    Global.gl.clear(Global.gl.COLOR_BUFFER_BIT | Global.gl.DEPTH_BUFFER_BIT);
}



export function InitRendering() {
    const canvas = document.getElementById("gl-canvas");

    const gl = canvas.getContext("webgl2");

    // Only continue if WebGL is available and working
    if (gl === null) {
        console.warn(
            "Unable to initialize WebGL",
        );
        return;
    }

    Global.gl = gl;
    Global.canvas = canvas;

    // Set clear color to black, fully opaque
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    // Clear the color buffer with specified clear color
    gl.clear(gl.COLOR_BUFFER_BIT);

    // Initialize a shader program; this is where all the lighting
    // for the vertices and so forth is established.
    const shaderProgram = initShaderProgram();

    const programInfo = {
        program: shaderProgram,
        attribLocations: {
            vertexPosition: gl.getAttribLocation(shaderProgram, "aVertexPosition"),
            textureCoord: gl.getAttribLocation(shaderProgram, "aTextureCoord"),
        },
        uniformLocations: {
            projectionMatrix: gl.getUniformLocation(shaderProgram, "uProjectionMatrix"),
            modelViewMatrix: gl.getUniformLocation(shaderProgram, "uModelViewMatrix"),
            modelMatrix: gl.getUniformLocation(shaderProgram, "modelMatrix"),
            uTexture: gl.getUniformLocation(shaderProgram, "uTexture"),
            health: gl.getUniformLocation(shaderProgram, "uHealth"),
            uDepth: gl.getUniformLocation(shaderProgram, "uDepth"),
            uKa: gl.getUniformLocation(shaderProgram, "uKa"),
            uLightPosition: gl.getUniformLocation(shaderProgram, "uLightPosition"),
            uLightColor: gl.getUniformLocation(shaderProgram, "uLightColor"),
        },
    };

    Global.programInfo=programInfo;

    //* Create the buffers

    const fb = GenerateStaticMeshs();

    return {
        gl: gl,
        programInfo: programInfo
    }
}
//#endregion

//#region Rendering Each Frame

function CreateMatricies() {
    // Get scene settings

    // Init projection matrix
    const projectionMatrix = new Mat4();

    // Set the projection matrix to an actual projection matrix
    projectionMatrix.perspective(camera.fov, camera.zNear, camera.zFar);

    // Initialise the model view matrix (Not to be confused with the model matrix)
    const modelViewMatrix = new Mat4();

    // Move the world based on player inverted position (so that enemies going towards the player go to the player)
    modelViewMatrix.translate([-player.transform.position.x - camera.transform.position.x, -player.transform.position.y - camera.transform.position.y, -player.transform.position.z - camera.transform.position.z])

    // Apply viewbobbing
    const bobRate = player.sprinting ? 1.2 : 1;

    modelViewMatrix.translate([0, Math.sin((input.angle / 1.3) * bobRate) / 5, 0]);


    // Rotate the camera
    projectionMatrix.rotate([1, 0, 0], -camera.transform.rotation.y);
    projectionMatrix.rotate([0, 1, 0], -camera.transform.rotation.x);

    // Return then to be used (obvs)
    return [projectionMatrix, modelViewMatrix];

}


function ResetBuffers() {
    // objects.mesh.other = [];
    // objects.mesh.enemies =    [];
    objects.mesh.colliders = [];
}

export function Render(programInfo) {


    ResetBuffers();

    // console.log(objects.GetAllObjects());

    // Clear everything
    ReadyScene();

    // Get matricies
    const [projectionMatrix, modelViewMatrix] = CreateMatricies();

    const allObjs = objects.mesh.GetAll();

    for (let obj of allObjs) {
        RenderBuffer(obj, programInfo);
    }

    const light = new Light({
        transform: Transform.default().SetPositionf(1000, 10, 222)
    })

    light.toShader();


    // Assign the projection matrix and model view matrix
    //? Note that the mode matrix (not the mode view matrix) is set on a per buffer basis
    //? hence it is set in the RenderBuffer() function

    Global.gl.uniformMatrix4fv(
        programInfo.uniformLocations.projectionMatrix,
        false,
        projectionMatrix.m,
    );

    let targetHealth = 0;



    if (player.health > 20) {
        targetHealth = MUtil.clamp(player.health / 100, 0, 1)
    }
    else {
        const blinkSpeed = (101 - player.health) / 20
        targetHealth = MUtil.clamp((player.health / 100) + (Math.sin(player.angle * MathUtil.Deg2Rad * blinkSpeed) / 5), 0, 1);
    }


    // Set Player health in shader
    Global.gl.uniform1f(
        programInfo.uniformLocations.health,
        targetHealth
    );



    Global.gl.uniformMatrix4fv(
        programInfo.uniformLocations.modelViewMatrix,
        false,
        modelViewMatrix.m,
    );
}

function RenderBuffer(mesh, programInfo, vertexCount = 36) {

    Global.gl.bindBuffer(Global.gl.ARRAY_BUFFER, null);

    const modelMatrix = mesh.InitModelMatrix();
    const modelDist = VectorUtil.GetLength(VectorUtil.Subtract(mesh.transform.position, player.transform.position));

    Global.gl.useProgram(programInfo.program);

    Global.gl.uniform1f(
        programInfo.uniformLocations.uDepth,
        MUtil.clamp(modelDist / 400, 0.3, .9)
    )

    Global.gl.uniform1f(
        programInfo.uniformLocations.uKa,
        0.8
    )

    //* Set the modelMatrix (NOT MODEL VIEW MATRIX)

    Global.gl.uniformMatrix4fv(
        programInfo.uniformLocations.modelMatrix,
        false,
        modelMatrix.m
    )

    Global.gl.bindBuffer(Global.gl.ELEMENT_ARRAY_BUFFER, mesh.buffers.index);

    Global.gl.activeTexture(Global.gl.TEXTURE0);
    Global.gl.bindTexture(Global.gl.TEXTURE_2D, mesh.texture);
    Global.gl.uniform1i(programInfo.uniformLocations.uTexture, 0);

    SetPositionInBuffer(mesh.buffers, programInfo);
    SetTexCoordInBuffer(mesh.buffers, programInfo);
    SetNormalsInBuffer(mesh.buffers, programInfo);

    //! RENDERING

    {
        Global.gl.drawElements(Global.gl.TRIANGLES, vertexCount, Global.gl.UNSIGNED_SHORT, 0);
    }
}

// Tell WebGL how to pull out the positions from the position
// buffer into the vertexPosition attribute.
function SetPositionInBuffer(buffers, programInfo) {

    const size = 3;
    const type = Global.gl.FLOAT;
    Global.gl.bindBuffer(Global.gl.ARRAY_BUFFER, buffers.position);
    Global.gl.vertexAttribPointer(
        programInfo.attribLocations.vertexPosition,
        size,
        type,
        false,
        0,
        0,
    );
    Global.gl.enableVertexAttribArray(programInfo.attribLocations.vertexPosition);
}


function SetTexCoordInBuffer(buffers, programInfo) {
    const size = 2;
    const type = Global.gl.FLOAT;



    Global.gl.bindBuffer(Global.gl.ARRAY_BUFFER, buffers.texCoord);

    Global.gl.vertexAttribPointer(
        programInfo.attribLocations.textureCoord,
        size,
        type,
        false,
        0,
        0,
    );

    Global.gl.enableVertexAttribArray(programInfo.attribLocations.textureCoord);
}

function SetNormalsInBuffer(buffers, programInfo) {
    const gl = Global.gl;
    
    const normalLocation = gl.getAttribLocation(programInfo.program, "aNormal");
    gl.enableVertexAttribArray(normalLocation);
    gl.vertexAttribPointer(normalLocation, 3, gl.FLOAT, false, 0,12);
}
//#endregion


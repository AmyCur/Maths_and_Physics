import { Mesh } from "../game_objects/Mesh.js";
import { BoxCollider, ColliderUtils } from "../game_objects/Colliders.js";
import { Transform } from "../game_objects/Transform.js";
import { Buffer } from "./Buffer.js";
import { GetShape } from "./shapes/Shapes.js";
import { Vector3 } from "../vectors/Vector3.js";
import { objects } from "../game_objects/Objects.js";
import { Global } from "../util/Global.js";

export const MeshCreator = {

  UpdateTexCoordData(mesh, data){
    const nt = data
    const sc = mesh.transform.scale;

    // nt[21]=nt[21]*sc.z;

    // for(const t of data.texCoord){
    //   nt.push(t/sc.z);
    // }
    
    
    
    return nt;
  },

  CreateStandardMesh(meshData){
    // Takes in a texture, and a transform

    return MeshCreator.CreateMesh({
      shape: "cube",
      properties: {
        raycastable: true,
        name: "StandardObject",
        texture: meshData.texture
      },
      components: {
        collider: BoxCollider.default(),
      },
      transform: meshData.transform,
      velocity: {
        current: Vector3.zero(), 
      },
      targetArray: (v) => objects.mesh.static.push(v)
    })
  },

  CreateMesh(meshData) {

    const bufferData = GetShape(meshData.shape);


    // bufferData.texCoord=this.UpdateTexCoordData(meshData, bufferData);

    
    const bufferInstance = this.CreateBuffer(bufferData);

    if(meshData.properties===undefined) meshData.properties=Mesh.defaultProperties();
    if(meshData.components===undefined) meshData.components={};

    const m = {};

    for(const prop in meshData){
      m[prop] = meshData[prop];
    }

    m["bufferData"] = bufferData;

    m["buffers"] = new Buffer(
        bufferInstance.positionBuffer,
        bufferInstance.textureBuffer,
        bufferInstance.indexBuffer,
    );

  
    const mesh = new Mesh(m);



    if(meshData.targetArray!==undefined) meshData.targetArray(mesh);
    // if(mesh.properties.name==="Button") console.log(mesh);

    return mesh;
  },

  CreateBuffer(data) {
    const positionBuffer = this.CreatePositionBuffer(data.position);
    const textureBuffer = this.CreateTextureBuffer(data.texCoord);
    const indexBuffer = this.CreateIndexBuffer(data.index);

    return {
      positionBuffer: positionBuffer,
      textureBuffer: textureBuffer,
      indexBuffer: indexBuffer,
    };
  },

  CreatePositionBuffer(positions) {
    // Create a buffer for the square's positions.
    const positionBuffer = Global.gl.createBuffer();

    // Select the positionBuffer as the one to apply buffer
    // operations to from here out.
    Global.gl.bindBuffer(Global.gl.ARRAY_BUFFER, positionBuffer);



    // Now pass the list of positions into WebGL to build the
    // shape. We do this by creating a Float32Array from the
    // JavaScript array, then use it to fill the current buffer.
    Global.gl.bufferData(Global.gl.ARRAY_BUFFER, new Float32Array(positions), Global.gl.STATIC_DRAW);

    return positionBuffer;
  },


  CreateTextureBuffer(texCoords) {
    const textureCoordBuffer = Global.gl.createBuffer();
    Global.gl.bindBuffer(Global.gl.ARRAY_BUFFER, textureCoordBuffer);


    Global.gl.bufferData(
      Global.gl.ARRAY_BUFFER,
      new Float32Array(texCoords),
      Global.gl.STATIC_DRAW,
    );

    return textureCoordBuffer;
  },


  CreateIndexBuffer(indices) {
    const indexBuffer = Global.gl.createBuffer();
    Global.gl.bindBuffer(Global.gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

    // This array defines each face as two triangles, using the
    // indices into the vertex array to specify each triangle's
    // position.


    // Now send the element array to GL

    Global.gl.bufferData(
      Global.gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array(indices),
      Global.gl.STATIC_DRAW
    );

    return indexBuffer;
  }
}


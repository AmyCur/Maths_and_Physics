import { EnemyManager } from "../enemies/EnemyManager.js";
import { Buffer } from "../rendering/Buffer.js";
import { MeshCreator } from "../rendering/MeshCreator.js";
import { textures } from "../rendering/Textures.js";
import { Global } from "../util/Global.js";
import { Vector3 } from "../vectors/Vector3.js";
import { BoxCollider } from "./Colliders.js";
import { objects } from "./Objects.js";
import { Transform } from "./Transform.js";

export class MedKit{
    constructor(heal){
        this.heal=heal;
    }

    static CreateNewMedKit(){
        const tv = EnemyManager.GetRandomVectorAroundThePlayer();

        MeshCreator.CreateMesh({
            shape: "cube",
            properties: {
                name: "MedKit",
                raycastable: false,
                texture: textures.paths.health_pack
            },            
            components: {
                collider: BoxCollider.default().SetTrigger(true)
            },
            transform: Transform.default().SetPosition(tv).SetScalef(1,.5,1),
            velocity: {
                current: Vector3.zero(),
            },
            targetArray: (v) => objects.mesh.other.push(v)
        })
    }
}
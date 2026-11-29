import { BoxCollider } from "../game_objects/Colliders.js";
import { objects } from "../game_objects/Objects.js";
import { Vector3 } from "../vectors/Vector3.js";
import { Buffer } from "./Buffer.js";
import { MeshCreator } from "./MeshCreator.js";
import { textures } from "./Textures.js";
import { GetCube } from "./shapes/Cube.js";
import { Transform } from "../game_objects/Transform.js";
import { player } from "../game_objects/Player.js";
import { VectorUtil } from "../util/VectorUtil.js";
import { MathUtil } from "../util/MathUtil.js";
import { Time } from "../util/Time.js";

export function CreateWalls(fb, gl) {
}


function CreateGenericFloor(gl, position = Vector3.zero(), scale = new Vector3(200, 10, 200)) {
    const texture = textures.paths.c1a0_labflr;

    return MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Floor",
            texture: texture
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPosition(position).SetScale(scale),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });
}

function CreateTunnelSegment(gl, position = Vector3.zero(), scale = new Vector3(200, 10, 200), rotated = false) {
    const floor = CreateGenericFloor(gl, position, scale);

    const wallSize = new Vector3(20, 100, scale.z);

    const wTexture = textures.paths.babfl1;

    const rw = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "W1",
            texture: wTexture
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPosition(VectorUtil.Add(position, new Vector3
            (
                (scale.x / 2) + scale.y,
                (wallSize.y / 2) + (scale.y / 2),
                0
            ))).SetScale(wallSize),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    const lw = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "W2",
            texture: wTexture
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPosition(VectorUtil.Add(position, new Vector3
            (
                -(scale.x / 2) - scale.y,
                (wallSize.y / 2) + (scale.y / 2),
                0
            ))).SetScale(wallSize),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    const ceiling = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPosition(VectorUtil.Add(position, new Vector3(0, 110, 0))).SetScalef(scale.x, 10, scale.z).SetRotationf(0, 90 * MathUtil.Deg2Rad, 0),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    return {
        floor: floor,
        left_wall: lw,
        right_wall: rw,
        ceiling: ceiling,
    }
}

function CreateRotatedTunnelSegment(gl, position = Vector3.zero(), scale = new Vector3(200, 10, 200)) {
    const floor = CreateGenericFloor(gl, position, scale);

    const wallSize = new Vector3(scale.x, 100, 20);

    const wTexture = textures.paths.babfl1;

    const rw = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "W1",
            texture: wTexture
        },
        components: {
            collider: null,
        },
        transform: Transform.default().SetPosition(VectorUtil.Add(position, new Vector3
            (
                0,
                (wallSize.y / 2) + (scale.y / 2),
                (scale.z/2)+scale.y
            ))).SetScale(wallSize),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    const lw = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "W2",
            texture: wTexture
        },
        components: {
            collider: null,
        },
        transform: Transform.default().SetPosition(VectorUtil.Add(position, new Vector3
            (
                0,
                (wallSize.y / 2) + (scale.y / 2),
                -(scale.z/2)-scale.y
                
            ))).SetScale(wallSize),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    const ceiling = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPosition(VectorUtil.Add(position, new Vector3(0, 110, 0))).SetScalef(scale.x, 10, scale.z).SetRotationf(0, 90 * MathUtil.Deg2Rad, 0),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    return {
        floor: floor,
        left_wall: lw,
        right_wall: rw,
        ceiling: ceiling,
    }
}

export function GenerateStaticMeshs(gl) {

    //#region First Hallway

    let floors = [];

    const ts = new Vector3(100, 10, 100);

    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(ts.x / 3, 55, (ts.z / 2)).SetScalef(ts.x / 3, 100, 1),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_p2b
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(0, 55, (ts.z / 2)).SetScalef(ts.x / 3, 100, 1),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(-ts.x / 3, 55, (ts.z / 2)).SetScalef(ts.x / 3, 100, 1),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    for (let i = 0; i < 7; i++) {

        const tp = i - 1 >= 0 ? VectorUtil.Add(floors[i - 1].floor.transform.position, new Vector3(0, 0, -floors[i - 1].floor.transform.scale.z)) : Vector3.zero();

        floors.push(CreateTunnelSegment(gl, tp, ts));
    }

    const finalFloor = floors[floors.length - 1].floor;

    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(ts.x / 3, 55, (ts.z / 2) + finalFloor.transform.position.z - finalFloor.transform.scale.z).SetScalef(ts.x / 3, 100, 1),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_p2b
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(0, 55, (ts.z / 2) + finalFloor.transform.position.z - finalFloor.transform.scale.z).SetScalef(ts.x / 3, 100, 1),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Ceiling",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(-ts.x / 3, 55, (ts.z / 2) + finalFloor.transform.position.z - finalFloor.transform.scale.z).SetScalef(ts.x / 3, 100, 1),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    const door = floors[floors.length - 1].right_wall;
    door.properties.name = "Door";
    objects.RemoveItemFromArray(door, objects.mesh.static);
    objects.mesh.other.push(door);

    const bb = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: false,
            name: "ButtonBase",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(finalFloor.transform.position.x, finalFloor.transform.position.y + 9, finalFloor.transform.position.z).SetScalef(8, 18, 8),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: false,
            name: "Door",
            texture: textures.paths.silo2_w1
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(finalFloor.transform.position.x, finalFloor.transform.position.y + 9, finalFloor.transform.position.z).SetScalef(8, 18, 8),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    const button = MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "Button",
            texture: textures.paths.tung
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(bb.transform.position.x, bb.transform.position.y + (bb.transform.scale.y / 2) + 2.5, bb.transform.position.z).SetScalef(8, 5, 8),
        velocity: {
            current: Vector3.zero(),
        },

        targetArray: (v) => objects.mesh.static.push(v),

        moved: false,
        moving: false,

        OnRaycast: (mesh) => {
            console.log(mesh.moving);
            if (!mesh.moving) {
                const door = objects.FindFirstByName("Door", objects.mesh.other);

                Time.LerpOverTime(door.transform.position, new Vector3(door.transform.position.x, mesh.moved ? 55 : 155, door.transform.position.z), {
                    set: (v) => door.transform.position = v,
                    start: () => mesh.moving = true,
                    end: () => mesh.moving = false,
                }, 4000)
                mesh.moved = !mesh.moved;
            }
        },
    });
    //#endregion
    const f = floors[floors.length-1];
    floors = [f];

    for (let i = 0; i < 12; i++) {

        const tp = i - 1 >= 0 ? VectorUtil.Add(floors[i - 1].floor.transform.position, new Vector3(floors[i-1].floor.transform.scale.x, 0, 0)) : VectorUtil.Add(f.floor.transform.position, new Vector3(ts.x*1.5,0,0));

        floors.push(CreateRotatedTunnelSegment(gl, tp, ts.SXZ()));
    }

    const finalFloor2 = floors[floors.length - 1].floor;



    function CreateCorners() {

        const allColliders = objects.GetAllColliderObjects();

        for (const mesh of allColliders) {

            const cp = mesh.transform.position;
            const scale = mesh.transform.scale;

            const corners = [
                // Bottom Front Left corner
                new Vector3(cp.x - (scale.x / 2), cp.y - (scale.y / 2), cp.z - (scale.z / 2)),

                // Bottom Front Right corner
                new Vector3(cp.x + (scale.x / 2), cp.y - (scale.y / 2), cp.z - (scale.z / 2)),

                // Top Front Left corner
                new Vector3(cp.x - (scale.x / 2), cp.y + (scale.y / 2), cp.z - (scale.z / 2)),

                // Top Front Right corner
                new Vector3(cp.x + (scale.x / 2), cp.y + (scale.y / 2), cp.z - (scale.z / 2)),

                // Bottom Back Left corner
                new Vector3(cp.x - (scale.x / 2), cp.y - (scale.y / 2), cp.z + (scale.z / 2)),

                // Bottom Back Right corner
                new Vector3(cp.x + (scale.x / 2), cp.y - (scale.y / 2), cp.z + (scale.z / 2)),

                // Top Back Left corner
                new Vector3(cp.x - (scale.x / 2), cp.y + (scale.y / 2), cp.z + (scale.z / 2)),

                // Top Back Right corner
                new Vector3(cp.x + (scale.x / 2), cp.y + (scale.y / 2), cp.z + (scale.z / 2)),
            ]


            // for (const cornerPos of corners) {
            const meshPos = mesh.transform.position;
            const meshScale = mesh.transform.scale;

            const colliderPositionOffset = mesh.components.collider.offset;
            const colliderScaleOffset = mesh.components.collider.scale;

            const colliderPos = VectorUtil.Add(meshPos, colliderPositionOffset);
            const colliderScale = VectorUtil.MultiplyVector(meshScale, colliderScaleOffset);

            const minBounds = VectorUtil.Subtract(colliderPos, VectorUtil.Dividef(colliderScale, 2));
            const maxBounds = VectorUtil.Add(colliderPos, VectorUtil.Dividef(colliderScale, 2));

            MeshCreator.CreateMesh(gl, {
                shape: "cube",
                properties: {
                    raycastable: true,
                    name: "Floor 2",
                    texture: textures.paths.tung
                },
                components: {
                    collider: BoxCollider.default(),
                },
                transform: Transform.default().SetPosition(minBounds).SetScalef(2, 2, 2),
                velocity: {
                    current: Vector3.zero(),
                },
                targetArray: (v) => objects.mesh.static.push(v)

            })

            MeshCreator.CreateMesh(gl, {
                shape: "cube",
                properties: {
                    raycastable: true,
                    name: "Floor 2",
                    texture: textures.paths.tung
                },
                components: {
                    collider: BoxCollider.default(),
                },
                transform: Transform.default().SetPosition(maxBounds).SetScalef(2, 2, 2),
                velocity: {
                    current: Vector3.zero(),
                },
                targetArray: (v) => objects.mesh.static.push(v)

            })
        }
    }

    // CreateCorners();





    return floors[0].floor;
}
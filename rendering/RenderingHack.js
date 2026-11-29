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

export function CreateWalls(fb, gl) {

    const texture = textures.paths.tung;


    MeshCreator.CreateMesh(gl, {
        shape: "cube",
        properties: {
            raycastable: true,
            name: "W1",
            texture: texture
        },
        components: {
            collider: BoxCollider.default(),
        },
        transform: Transform.default().SetPositionf(500, 0, 0).SetScalef(1, 100, 100),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    // MeshCreator.CreateMesh(gl, {
    //     shape: "cube",
    //     properties: {
    //         raycastable: true,
    //         name: "W2",
    //         texture: texture
    //     },
    //     components: {
    //         collider: BoxCollider.default(),
    //     },
    //     transform: Transform.default().SetPositionf(-100, 0, 0).SetScalef(1, 100, 100),
    //     velocity: {
    //         current: Vector3.zero(),
    //     },
    //     targetArray: (v) => objects.mesh.static.push(v)

    // });

    // MeshCreator.CreateMesh(gl, {
    //     shape: "cube",
    //     properties: {
    //         raycastable: true,
    //         name: "W3",
    //         texture: texture
    //     },
    //     components: {
    //         collider: BoxCollider.default(),
    //     },
    //     transform: Transform.default().SetPositionf(0, 0, 100).SetScalef(100, 100, 1),
    //     velocity: {
    //         current: Vector3.zero(),
    //     },
    //     targetArray: (v) => objects.mesh.static.push(v)
    // });

    // MeshCreator.CreateMesh(gl, {
    //     shape: "cube",
    //     properties: {
    //         raycastable: true,
    //         name: "W4",
    //         texture: texture
    //     },
    //     components: {
    //         collider: BoxCollider.default(),
    //     },
    //     transform: Transform.default().SetPositionf(0, 0, -100).SetScalef(100, 12.5, 1),
    //     velocity: {
    //         current: Vector3.zero(),
    //     },
    //     targetArray: (v) => objects.mesh.static.push(v)
    // });
}


function CreateGenericFloor(gl, position = Vector3.zero(), scale = new Vector3(100, 10, 200)) {
    const texture = textures.paths.generic015;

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

function CreateTunnelSegment(gl, position = Vector3.zero(), scale = new Vector3(100, 10, 200)) {
    const floor = CreateGenericFloor(gl, position, scale);

    const wallSize = new Vector3(20, 100, scale.z);

    const wTexture = textures.paths.silo2_p2;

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
        ceiling: rw,
    }
}

export function GenerateStaticMeshs(gl) {


    const buffer = GetCube();

    const floors = [];

    const ts = new Vector3(100, 10, 400);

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
        transform: Transform.default().SetPositionf(ts.x/3, 55, (ts.z / 2)).SetScalef(ts.x/3, 100, 1),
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
        transform: Transform.default().SetPositionf(0, 55, (ts.z / 2)).SetScalef(ts.x/3, 100, 1),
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
        transform: Transform.default().SetPositionf(-ts.x/3, 55, (ts.z / 2)).SetScalef(ts.x/3, 100, 1),
        velocity: {
            current: Vector3.zero(),
        },
        targetArray: (v) => objects.mesh.static.push(v)

    });

    for (let i = 0; i < 5; i++) {

        const tp = i - 1 >= 0 ? VectorUtil.Add(floors[i - 1].floor.transform.position, new Vector3(0, 0, -floors[i - 1].floor.transform.scale.z)) : Vector3.zero();

        floors.push(CreateTunnelSegment(gl, tp, ts));
    }

    objects.RemoveItemFromArray(floors[floors.length-1].right_wall, objects.mesh.static);


    // const f1 = CreateTunnelSegment(gl).floor;
    // const f2 = CreateTunnelSegment(gl, VectorUtil.Subtract(f1.transform.position, new Vector3(0, 0, f1.transform.scale.z))).floor
    // const f3 = CreateTunnelSegment(gl, VectorUtil.Subtract(f2.transform.position, new Vector3(0, 0, f2.transform.scale.z))).floor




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
            transform: Transform.default().SetPosition(minBounds).SetScalef(0.8, 0.8, 0.8),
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
            transform: Transform.default().SetPosition(maxBounds).SetScalef(0.8, 0.8, 0.8),
            velocity: {
                current: Vector3.zero(),
            },
            targetArray: (v) => objects.mesh.static.push(v)

        })
    }
    // }





    return floors[0].floor;
}
/* eslint-disable react/no-unknown-property */
'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber';
import {
    useGLTF,
    useTexture,
    Environment,
    Lightformer,
} from '@react-three/drei';
import {
    BallCollider,
    CuboidCollider,
    Physics,
    RigidBody,
    useRopeJoint,
    useSphericalJoint,
    RigidBodyProps,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import * as THREE from 'three';

import cardGLB from './card.glb';
import lanyard from './lanyard.png';

extend({ MeshLineGeometry, MeshLineMaterial });

interface LanyardProps {
    position?: [number, number, number];
    gravity?: [number, number, number];
    fov?: number;
    transparent?: boolean;
    cardModelUrl?: string;
    cardTextureUrl?: string;
    cardBackTextureUrl?: string;
    bandTextureUrl?: string;
}

export default function Lanyard({
    position = [0, 0, 30],
    gravity = [0, -40, 0],
    fov = 20,
    transparent = true,
    cardModelUrl,
    cardTextureUrl,
    cardBackTextureUrl,
    bandTextureUrl,
}: LanyardProps) {
    const [isMobile, setIsMobile] = useState<boolean>(
        () => typeof window !== 'undefined' && window.innerWidth < 768,
    );

    useEffect(() => {
        const handleResize = (): void => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="relative z-0 flex h-full min-h-[746px] w-full origin-center scale-105 transform touch-none items-start justify-center select-none [&_canvas]:cursor-grab [&_canvas]:touch-none [&_canvas]:active:cursor-grabbing">
            <Canvas
                camera={{ position, fov }}
                dpr={[1, isMobile ? 1.5 : 2]}
                gl={{ alpha: transparent }}
                onPointerDown={(event) => event.preventDefault()}
                onCreated={({ gl }) =>
                    gl.setClearColor(
                        new THREE.Color(0x000000),
                        transparent ? 0 : 1,
                    )
                }
            >
                <ambientLight intensity={Math.PI} />
                <Physics
                    gravity={gravity}
                    timeStep={isMobile ? 1 / 30 : 1 / 60}
                >
                    <Band
                        bandTextureUrl={bandTextureUrl}
                        cardBackTextureUrl={cardBackTextureUrl}
                        cardModelUrl={cardModelUrl}
                        cardTextureUrl={cardTextureUrl}
                        isMobile={isMobile}
                    />
                </Physics>
                <Environment blur={0.75}>
                    <Lightformer
                        intensity={2}
                        color="white"
                        position={[0, -1, 5]}
                        rotation={[0, 0, Math.PI / 3]}
                        scale={[100, 0.1, 1]}
                    />
                    <Lightformer
                        intensity={3}
                        color="white"
                        position={[-1, -1, 1]}
                        rotation={[0, 0, Math.PI / 3]}
                        scale={[100, 0.1, 1]}
                    />
                    <Lightformer
                        intensity={3}
                        color="white"
                        position={[1, 1, 1]}
                        rotation={[0, 0, Math.PI / 3]}
                        scale={[100, 0.1, 1]}
                    />
                    <Lightformer
                        intensity={10}
                        color="white"
                        position={[-10, 0, 14]}
                        rotation={[0, Math.PI / 2, Math.PI / 3]}
                        scale={[100, 10, 1]}
                    />
                </Environment>
            </Canvas>
        </div>
    );
}

interface BandProps {
    maxSpeed?: number;
    minSpeed?: number;
    isMobile?: boolean;
    cardModelUrl?: string;
    cardTextureUrl?: string;
    cardBackTextureUrl?: string;
    bandTextureUrl?: string;
}

function Band({
    maxSpeed = 50,
    minSpeed = 0,
    isMobile = false,
    cardModelUrl,
    cardTextureUrl,
    cardBackTextureUrl,
    bandTextureUrl,
}: BandProps) {
    // Using "any" for refs since the exact types depend on Rapier's internals
    const band = useRef<any>(null);
    const fixed = useRef<any>(null);
    const j1 = useRef<any>(null);
    const j2 = useRef<any>(null);
    const j3 = useRef<any>(null);
    const card = useRef<any>(null);
    const pointer = useRef({ x: 0, y: 0 });

    const vec = new THREE.Vector3();
    const ang = new THREE.Vector3();
    const rot = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const { camera, gl } = useThree();

    const segmentProps: any = {
        type: 'dynamic' as RigidBodyProps['type'],
        canSleep: true,
        colliders: false,
        angularDamping: 4,
        linearDamping: 4,
    };

    const { nodes, materials } = useGLTF(cardModelUrl || cardGLB) as any;
    const texture = useTexture(bandTextureUrl || lanyard);
    const cardNode =
        nodes.card ??
        Object.values(nodes).find(
            (node: any) => node?.isMesh && node?.geometry,
        );
    const cardMaterial = materials.base ?? (cardNode as any)?.material;
    const [curve] = useState(
        () =>
            new THREE.CatmullRomCurve3([
                new THREE.Vector3(),
                new THREE.Vector3(),
                new THREE.Vector3(),
                new THREE.Vector3(),
            ]),
    );
    const [dragged, drag] = useState<false | THREE.Vector3>(false);
    const [hovered, hover] = useState(false);

    useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
    useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
    useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
    useSphericalJoint(j3, card, [
        [0, 0, 0],
        [0, 1.45, 0],
    ]);

    useEffect(() => {
        if (hovered) {
            document.body.style.cursor = dragged ? 'grabbing' : 'grab';
            return () => {
                document.body.style.cursor = 'auto';
            };
        }
    }, [hovered, dragged]);

    useEffect(() => {
        const canvas = gl.domElement;

        const updatePointer = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            pointer.current.x =
                ((event.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.current.y =
                -((event.clientY - rect.top) / rect.height) * 2 + 1;
        };

        const pointerToWorld = () => {
            vec.set(pointer.current.x, pointer.current.y, 0.5).unproject(
                camera,
            );
            dir.copy(vec).sub(camera.position).normalize();
            return vec.add(dir.multiplyScalar(camera.position.length()));
        };

        const handlePointerDown = (event: PointerEvent) => {
            if (event.button !== 0 || !card.current) return;

            event.preventDefault();
            updatePointer(event);
            canvas.setPointerCapture?.(event.pointerId);
            [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());

            const dragOffset = new THREE.Vector3()
                .copy(pointerToWorld())
                .sub(vec.copy(card.current.translation()));

            canvas.dataset.lanyardDragging = 'true';
            canvas.dataset.lanyardDragCount = String(
                Number(canvas.dataset.lanyardDragCount || 0) + 1,
            );
            document.body.style.cursor = 'grabbing';
            drag(dragOffset);
        };

        const handlePointerMove = (event: PointerEvent) => {
            updatePointer(event);
        };

        const handlePointerUp = (event: PointerEvent) => {
            canvas.releasePointerCapture?.(event.pointerId);
            canvas.dataset.lanyardDragging = 'false';
            document.body.style.cursor = hovered ? 'grab' : 'auto';
            drag(false);
        };

        canvas.addEventListener('pointerdown', handlePointerDown);
        canvas.addEventListener('pointermove', handlePointerMove);
        canvas.addEventListener('pointerup', handlePointerUp);
        canvas.addEventListener('pointercancel', handlePointerUp);

        return () => {
            canvas.removeEventListener('pointerdown', handlePointerDown);
            canvas.removeEventListener('pointermove', handlePointerMove);
            canvas.removeEventListener('pointerup', handlePointerUp);
            canvas.removeEventListener('pointercancel', handlePointerUp);
        };
    }, [camera, dir, gl.domElement, hovered, vec]);

    const handlePointerDown = (e: any) => {
        e.stopPropagation();
        e.nativeEvent?.preventDefault?.();
        e.target.setPointerCapture(e.pointerId);
        drag(
            new THREE.Vector3()
                .copy(e.point)
                .sub(vec.copy(card.current.translation())),
        );
    };

    const handlePointerUp = (e: any) => {
        e.stopPropagation();
        e.target.releasePointerCapture(e.pointerId);
        drag(false);
    };

    useFrame((state, delta) => {
        if (dragged && typeof dragged !== 'boolean') {
            vec.set(pointer.current.x, pointer.current.y, 0.5).unproject(
                state.camera,
            );
            dir.copy(vec).sub(state.camera.position).normalize();
            vec.add(dir.multiplyScalar(state.camera.position.length()));
            [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
            card.current?.setNextKinematicTranslation({
                x: vec.x - dragged.x,
                y: vec.y - dragged.y,
                z: vec.z - dragged.z,
            });
        }
        if (fixed.current) {
            [j1, j2].forEach((ref) => {
                if (!ref.current.lerped)
                    ref.current.lerped = new THREE.Vector3().copy(
                        ref.current.translation(),
                    );
                const clampedDistance = Math.max(
                    0.1,
                    Math.min(
                        1,
                        ref.current.lerped.distanceTo(
                            ref.current.translation(),
                        ),
                    ),
                );
                ref.current.lerped.lerp(
                    ref.current.translation(),
                    delta *
                        (minSpeed + clampedDistance * (maxSpeed - minSpeed)),
                );
            });
            curve.points[0].copy(j3.current.translation());
            curve.points[1].copy(j2.current.lerped);
            curve.points[2].copy(j1.current.lerped);
            curve.points[3].copy(fixed.current.translation());
            band.current.geometry.setPoints(
                curve.getPoints(isMobile ? 16 : 32),
            );
            ang.copy(card.current.angvel());
            rot.copy(card.current.rotation());
            card.current.setAngvel({
                x: ang.x,
                y: ang.y - rot.y * 0.25,
                z: ang.z,
            });
        }
    });

    curve.curveType = 'chordal';
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.colorSpace = THREE.SRGBColorSpace;

    return (
        <>
            <group position={[0, 4, 0]}>
                <RigidBody
                    ref={fixed}
                    {...segmentProps}
                    type={'fixed' as RigidBodyProps['type']}
                />
                <RigidBody
                    position={[0.5, 0, 0]}
                    ref={j1}
                    {...segmentProps}
                    type={'dynamic' as RigidBodyProps['type']}
                >
                    <BallCollider args={[0.1]} />
                </RigidBody>
                <RigidBody
                    position={[1, 0, 0]}
                    ref={j2}
                    {...segmentProps}
                    type={'dynamic' as RigidBodyProps['type']}
                >
                    <BallCollider args={[0.1]} />
                </RigidBody>
                <RigidBody
                    position={[1.5, 0, 0]}
                    ref={j3}
                    {...segmentProps}
                    type={'dynamic' as RigidBodyProps['type']}
                >
                    <BallCollider args={[0.1]} />
                </RigidBody>
                <RigidBody
                    position={[2, 0, 0]}
                    ref={card}
                    {...segmentProps}
                    type={
                        dragged
                            ? ('kinematicPosition' as RigidBodyProps['type'])
                            : ('dynamic' as RigidBodyProps['type'])
                    }
                >
                    <CuboidCollider args={[0.8, 1.125, 0.01]} />
                    <group
                        scale={2.5}
                        position={[0, -1.2, -0.05]}
                        onPointerOver={(e: any) => {
                            e.stopPropagation();
                            hover(true);
                        }}
                        onPointerOut={(e: any) => {
                            e.stopPropagation();
                            hover(false);
                        }}
                        onPointerUp={handlePointerUp}
                        onPointerDown={handlePointerDown}
                    >
                        <mesh position={[0, 0, 0.25]}>
                            <boxGeometry args={[4, 5, 0.25]} />
                            <meshBasicMaterial
                                transparent
                                opacity={0.001}
                                side={THREE.DoubleSide}
                                depthWrite={false}
                            />
                        </mesh>
                        {cardNode ? (
                            <CardMesh
                                cardMaterial={cardMaterial}
                                clearcoat={isMobile ? 0 : 1}
                                geometry={(cardNode as any).geometry}
                            />
                        ) : (
                            <mesh>
                                <boxGeometry args={[0.8, 1.15, 0.04]} />
                                <meshPhysicalMaterial
                                    clearcoat={isMobile ? 0 : 1}
                                    color="#f5f5f5"
                                    roughness={0.9}
                                />
                            </mesh>
                        )}
                        {cardTextureUrl ? (
                            <CardImageFace
                                side="front"
                                textureUrl={cardTextureUrl}
                            />
                        ) : null}
                        {cardBackTextureUrl ? (
                            <CardImageFace
                                side="back"
                                textureUrl={cardBackTextureUrl}
                            />
                        ) : null}
                        {nodes.clip?.geometry ? (
                            <mesh
                                geometry={nodes.clip.geometry}
                                material={materials.metal}
                                material-roughness={0.3}
                            />
                        ) : null}
                        {nodes.clamp?.geometry ? (
                            <mesh
                                geometry={nodes.clamp.geometry}
                                material={materials.metal}
                            />
                        ) : null}
                    </group>
                </RigidBody>
            </group>
            <mesh ref={band}>
                <meshLineGeometry />
                <meshLineMaterial
                    color={bandTextureUrl ? '#ffffff' : '#111111'}
                    depthTest={false}
                    resolution={isMobile ? [1000, 2000] : [1000, 1000]}
                    useMap
                    map={texture}
                    repeat={[-4, 1]}
                    lineWidth={1}
                />
            </mesh>
        </>
    );
}

function CardMesh({
    cardMaterial,
    clearcoat,
    geometry,
}: {
    cardMaterial: any;
    clearcoat: number;
    geometry: any;
}) {
    return (
        <mesh geometry={geometry}>
            <meshPhysicalMaterial
                map={cardMaterial?.map}
                map-anisotropy={16}
                clearcoat={clearcoat}
                clearcoatRoughness={0.15}
                roughness={0.9}
                metalness={0.8}
            />
        </mesh>
    );
}

function CardImageFace({
    side,
    textureUrl,
}: {
    side: 'front' | 'back';
    textureUrl: string;
}) {
    const cardTexture = useTexture(textureUrl);
    const geometry = useMemo(
        () => createRoundedCardGeometry(0.704, 0.986, 0.035),
        [],
    );

    cardTexture.colorSpace = THREE.SRGBColorSpace;
    cardTexture.flipY = true;

    return (
        <mesh
            geometry={geometry}
            position={[0, 0.524, side === 'front' ? 0.012 : -0.006]}
            rotation={side === 'front' ? [0, 0, 0] : [0, Math.PI, 0]}
        >
            <meshBasicMaterial
                transparent
                map={cardTexture}
                polygonOffset
                polygonOffsetFactor={-1}
                side={THREE.FrontSide}
                toneMapped={false}
            />
        </mesh>
    );
}

function createRoundedCardGeometry(
    width: number,
    height: number,
    radius: number,
) {
    const x = -width / 2;
    const y = -height / 2;
    const shape = new THREE.Shape();

    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(
        x + width,
        y + height,
        x + width - radius,
        y + height,
    );
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);

    const geometry = new THREE.ShapeGeometry(shape, 12);
    const positions = geometry.attributes.position;
    const uvs: number[] = [];

    for (let index = 0; index < positions.count; index++) {
        const px = positions.getX(index);
        const py = positions.getY(index);
        uvs.push((px + width / 2) / width, (py + height / 2) / height);
    }

    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.computeVertexNormals();

    return geometry;
}

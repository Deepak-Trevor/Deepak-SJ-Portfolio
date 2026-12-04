import * as THREE from 'three';

export interface AIUniverse {
  stars: THREE.Points;
  neuralGroup: THREE.Group;
  neuralNodes: THREE.Points;
  neuralEdges: THREE.LineSegments;
  manifoldGroup: THREE.Group;
  manifoldPoints: THREE.Points;
  dataStreams: THREE.LineSegments;
  modelLayersGroup: THREE.Group;
  dispose: () => void;
}

/**
 * Builds an original AI & Data Science computational universe:
 *  - Sparse distant starfield
 *  - About Zone: Neural-network synaptic graph (nodes + weighted edges)
 *  - Projects Zone: Latent-space manifold point cloud & vertical data-stream filaments
 *  - Credentials Zone: Structured multi-layer model architecture planes
 * Uses restrained #FF4B25 orange, muted slate-blue, cyan, and violet accents on #050505.
 */
export function createAIUniverse(scene: THREE.Scene, isMobile: boolean): AIUniverse {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // 1. Sparse Distant Starfield (spanning z: 45 -> -165, kept clear of Hero at z=66)
  const starCount = isMobile ? 110 : 220;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 70;
    starPos[i * 3 + 1] = -8 + Math.random() * 36;
    starPos[i * 3 + 2] = 45 - Math.random() * 210;
  }
  const starGeo = trackGeo(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = trackMat(
    new THREE.PointsMaterial({
      color: 0xf4f0e9,
      size: 0.07,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
  );
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // 2. About Zone (z = 4 -> -22): Neural Network Synaptic Graph
  const neuralGroup = new THREE.Group();
  const nodeCount = isMobile ? 34 : 58;
  const nodeCoords: THREE.Vector3[] = [];
  const nodePos = new Float32Array(nodeCount * 3);
  const nodeColors = new Float32Array(nodeCount * 3);

  const cOrange = new THREE.Color(0xff4b25);
  const cBlue = new THREE.Color(0x5b7fa6);
  const cWarm = new THREE.Color(0xf4f0e9);

  for (let i = 0; i < nodeCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.6 + Math.random() * 8.5;
    const x = Math.cos(angle) * radius;
    const y = 0.5 + (Math.random() - 0.3) * 8.5;
    const z = 4 - Math.random() * 26;
    nodeCoords.push(new THREE.Vector3(x, y, z));
    nodePos[i * 3] = x;
    nodePos[i * 3 + 1] = y;
    nodePos[i * 3 + 2] = z;

    const col = i % 5 === 0 ? cOrange : i % 2 === 0 ? cBlue : cWarm;
    nodeColors[i * 3] = col.r;
    nodeColors[i * 3 + 1] = col.g;
    nodeColors[i * 3 + 2] = col.b;
  }

  const neuralGeo = trackGeo(new THREE.BufferGeometry());
  neuralGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
  neuralGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));
  const neuralMat = trackMat(
    new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    })
  );
  const neuralNodes = new THREE.Points(neuralGeo, neuralMat);

  // Connect nearby nodes into synaptic edges
  const edgePositions: number[] = [];
  const edgeColors: number[] = [];
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      const dist = nodeCoords[i].distanceTo(nodeCoords[j]);
      if (dist < 6.4) {
        edgePositions.push(
          nodeCoords[i].x,
          nodeCoords[i].y,
          nodeCoords[i].z,
          nodeCoords[j].x,
          nodeCoords[j].y,
          nodeCoords[j].z
        );
        const col = (i + j) % 7 === 0 ? cOrange : cBlue;
        edgeColors.push(col.r, col.g, col.b, col.r, col.g, col.b);
      }
    }
  }
  const edgeGeo = trackGeo(new THREE.BufferGeometry());
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  edgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(edgeColors, 3));
  const edgeMat = trackMat(
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    })
  );
  const neuralEdges = new THREE.LineSegments(edgeGeo, edgeMat);

  neuralGroup.add(neuralNodes, neuralEdges);
  scene.add(neuralGroup);

  // 3. Projects Zone (z = -24 -> -72): Latent-Space Manifold + Vertical Data Streams
  const manifoldGroup = new THREE.Group();
  const manifoldCount = isMobile ? 280 : 620;
  const mPos = new Float32Array(manifoldCount * 3);
  const mCol = new Float32Array(manifoldCount * 3);
  const cCyan = new THREE.Color(0x5ca4b5);
  const cViolet = new THREE.Color(0x725ca0);

  for (let i = 0; i < manifoldCount; i++) {
    const t = i / manifoldCount;
    const z = -24 - t * 48;
    const ribbon = Math.sin(t * Math.PI * 4) * 5.2;
    const spread = (Math.random() - 0.5) * 5.5;
    const x = ribbon + spread + (i % 2 === 0 ? -3.2 : 3.2);
    const y = Math.cos(t * Math.PI * 3 + x * 0.25) * 2.8 + (Math.random() - 0.5) * 2.2 + 1.8;

    mPos[i * 3] = x;
    mPos[i * 3 + 1] = y;
    mPos[i * 3 + 2] = z;

    const col = i % 9 === 0 ? cOrange : i % 3 === 0 ? cCyan : cViolet;
    mCol[i * 3] = col.r;
    mCol[i * 3 + 1] = col.g;
    mCol[i * 3 + 2] = col.b;
  }

  const mGeo = trackGeo(new THREE.BufferGeometry());
  mGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
  mGeo.setAttribute('color', new THREE.BufferAttribute(mCol, 3));
  const mMat = trackMat(
    new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    })
  );
  const manifoldPoints = new THREE.Points(mGeo, mMat);
  manifoldGroup.add(manifoldPoints);

  // Flowing data-stream filaments flanking the Projects corridor
  const streamCount = isMobile ? 22 : 44;
  const streamPos = new Float32Array(streamCount * 6);
  for (let i = 0; i < streamCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (5.2 + Math.random() * 6.5);
    const y = -1 + Math.random() * 9;
    const z = -22 - Math.random() * 48;
    const len = 1.8 + Math.random() * 3.4;

    streamPos[i * 6] = x;
    streamPos[i * 6 + 1] = y;
    streamPos[i * 6 + 2] = z;
    streamPos[i * 6 + 3] = x;
    streamPos[i * 6 + 4] = y;
    streamPos[i * 6 + 5] = z - len;
  }
  const streamGeo = trackGeo(new THREE.BufferGeometry());
  streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
  const streamMat = trackMat(
    new THREE.LineBasicMaterial({
      color: 0x5ca4b5,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
  );
  const dataStreams = new THREE.LineSegments(streamGeo, streamMat);
  manifoldGroup.add(dataStreams);
  scene.add(manifoldGroup);

  // 4. Credentials Zone (z = -74 -> -100): Structured Model Architecture Layers
  const modelLayersGroup = new THREE.Group();
  const layerMat = trackMat(
    new THREE.LineBasicMaterial({
      color: 0x4b6b94,
      transparent: true,
      opacity: 0.34,
    })
  );
  const accentLayerMat = trackMat(
    new THREE.LineBasicMaterial({
      color: 0xff4b25,
      transparent: true,
      opacity: 0.28,
    })
  );

  for (let i = 0; i < 5; i++) {
    const plane = trackGeo(new THREE.PlaneGeometry(11 - i * 0.8, 6.2 - i * 0.4, 6, 4));
    const edges = trackGeo(new THREE.EdgesGeometry(plane));
    const wire = new THREE.LineSegments(edges, i === 2 ? accentLayerMat : layerMat);
    wire.position.set(0, 2.2, -76 - i * 5.2);
    modelLayersGroup.add(wire);
  }
  scene.add(modelLayersGroup);

  return {
    stars,
    neuralGroup,
    neuralNodes,
    neuralEdges,
    manifoldGroup,
    manifoldPoints,
    dataStreams,
    modelLayersGroup,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}

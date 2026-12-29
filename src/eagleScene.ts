import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three'
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js'
import type { SceneObject } from './content/eagle'

const POINT_COUNT = 7000
// Seconds the points take to gather, and when the solid mesh has replaced them
const GATHER = 1.4
const SOLID = 2.2

type Item = {
  group: Group
  mesh?: Mesh
  points: Points<BufferGeometry, PointsMaterial>
  // Point positions on the object and scattered around it
  home: Float32Array
  scattered: Float32Array
}

// Binary layout: vertex count, index count, scale, int16 positions,
// uint8 sRGB colors, uint16 indices. Every block is padded to 4 bytes.
async function loadGeometry(url: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  const buffer = await response.arrayBuffer()
  const pad = (n: number) => Math.ceil(n / 4) * 4
  const [vertexCount, indexCount] = new Uint32Array(buffer, 0, 2)
  const [scale] = new Float32Array(buffer, 8, 1)
  const colorStart = pad(12 + vertexCount * 6)
  const packed = new Int16Array(buffer, 12, vertexCount * 3)
  const srgb = new Uint8Array(buffer, colorStart, vertexCount * 3)
  const indices = new Uint16Array(buffer, pad(colorStart + vertexCount * 3), indexCount)

  // Lighting works in linear space, while the file stores sRGB
  const colors = new Float32Array(vertexCount * 3)
  const color = new Color()
  for (let i = 0; i < colors.length; i += 3) {
    color
      .setRGB(srgb[i] / 255, srgb[i + 1] / 255, srgb[i + 2] / 255, SRGBColorSpace)
      .toArray(colors, i)
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute(
    'position',
    new BufferAttribute(Float32Array.from(packed, (v) => (v / 32767) * scale), 3),
  )
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  geometry.setIndex(new BufferAttribute(indices, 1))
  geometry.computeVertexNormals()
  return geometry
}

async function createItem(object: SceneObject): Promise<Item> {
  const home = new Float32Array(POINT_COUNT * 3)
  const colors = new Float32Array(POINT_COUNT * 3)
  const group = new Group()
  const position = new Vector3()
  const color = new Color(object.color)
  let mesh: Mesh | undefined

  if (object.model) {
    const geometry = await loadGeometry(object.model)
    // Reconstructed surfaces are open, so both sides can be visible
    mesh = new Mesh(
      geometry,
      new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }),
    )
    group.add(mesh)
    const sampler = new MeshSurfaceSampler(mesh).build()
    for (let i = 0; i < POINT_COUNT; i++) {
      sampler.sample(position, undefined, color)
      position.toArray(home, i * 3)
      color.toArray(colors, i * 3)
    }
  } else {
    // No reconstruction exists: a plain ball of points that never closes up
    for (let i = 0; i < POINT_COUNT; i++) {
      position.randomDirection().multiplyScalar(0.9)
      position.toArray(home, i * 3)
      color.toArray(colors, i * 3)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(home.slice(), 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  const points = new Points(
    geometry,
    new PointsMaterial({ size: 0.03, vertexColors: true, transparent: true }),
  )
  // Positions change every frame, so the cached bounds would be wrong
  points.frustumCulled = false
  group.add(points)
  group.visible = false

  const scattered = home.map((v) => v * 1.7 + (Math.random() - 0.5) * 3.4)
  return { group, mesh, points, home, scattered }
}

export async function createEagleScene(container: HTMLElement, objects: SceneObject[]) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  const items = await Promise.all(objects.map(createItem))

  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.domElement.className = 'absolute inset-0 size-full'
  container.prepend(renderer.domElement)

  const scene = new Scene()
  const light = new DirectionalLight(0xffffff, 1.6)
  light.position.set(-4, 5, 6)
  scene.add(new HemisphereLight(0xffffff, 0x8894a2, 2.4), light)
  scene.add(...items.map(({ group }) => group))

  const camera = new PerspectiveCamera(28, 1, 0.1, 50)
  // Aimed below the center to leave room for the caption
  camera.position.set(0, 0.4, 7.8)
  camera.lookAt(0, -0.3, 0)

  let current: Item | undefined
  let age = 0
  let angle = 0
  let dragX: number | null = null
  let visible = false
  let frame = 0
  let last = 0

  function movePoints(item: Item, amount: number) {
    const attribute = item.points.geometry.getAttribute('position') as BufferAttribute
    const { array } = attribute
    for (let i = 0; i < array.length; i++) {
      array[i] = item.scattered[i] + (item.home[i] - item.scattered[i]) * amount
    }
    attribute.needsUpdate = true
  }

  function draw() {
    if (!current) return
    const { group, mesh, points } = current
    if (mesh) {
      mesh.visible = age > GATHER + 0.1
      points.visible = age < SOLID
      if (points.visible) {
        movePoints(current, 1 - (1 - Math.min(1, age / GATHER)) ** 3)
        points.material.opacity = Math.min(1, (SOLID - age) / (SOLID - GATHER - 0.1))
      }
    } else {
      // The points start to gather, then drift apart and stay loose
      const gathering = 0.62 * Math.sin((age / 2.4) * Math.PI * 0.8)
      movePoints(current, age < 2.4 ? gathering : 0.4 + 0.04 * Math.sin(age))
      points.material.opacity = Math.max(0.55, Math.min(0.9, 1.35 - age * 0.3))
    }
    group.rotation.y = angle
    renderer.render(scene, camera)
  }

  function tick(now: number) {
    const delta = Math.min(0.05, (now - last) / 1000)
    last = now
    age += delta
    if (!reducedMotion && dragX === null && age > GATHER) angle += delta * 0.45
    draw()
    frame = visible ? requestAnimationFrame(tick) : 0
  }

  function start() {
    if (!visible || frame) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const resizeObserver = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = container
    renderer.setSize(clientWidth, clientHeight, false)
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
    draw()
  })
  resizeObserver.observe(container)

  // Rendering pauses while the viewer is off screen
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    start()
  })
  visibilityObserver.observe(container)

  const listeners = new AbortController()
  const { signal } = listeners
  const endDrag = () => (dragX = null)
  container.addEventListener(
    'pointerdown',
    (event) => {
      dragX = event.clientX
      container.setPointerCapture(event.pointerId)
    },
    { signal },
  )
  container.addEventListener(
    'pointermove',
    (event) => {
      if (dragX === null) return
      angle += (event.clientX - dragX) * 0.012
      dragX = event.clientX
    },
    { signal },
  )
  container.addEventListener('pointerup', endDrag, { signal })
  container.addEventListener('pointercancel', endDrag, { signal })

  return {
    show(index: number) {
      if (current) current.group.visible = false
      current = items[index]
      current.group.visible = true
      age = reducedMotion ? SOLID + 1 : 0
      angle = 0
      draw()
    },
    dispose() {
      visible = false
      cancelAnimationFrame(frame)
      listeners.abort()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      for (const { mesh, points } of items) {
        mesh?.geometry.dispose()
        points.geometry.dispose()
        points.material.dispose()
      }
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}

import { AmbientLight, DirectionalLight, DoubleSide, Mesh, MeshLambertMaterial, PerspectiveCamera, Scene } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { STLLoader } from 'three/addons/loaders/STLLoader.js'
import { SVGRenderer } from 'three/addons/renderers/SVGRenderer.js'
import { tr } from '../../i18n'

const width = 520
const height = 320

export function renderStl(source: string, interactive: boolean): HTMLElement {
  if (!/^\s*solid(?:\s|$)/.test(source)) throw new Error('Expected an ASCII STL model')
  const geometry = new STLLoader().parse(source)
  const positions = geometry.getAttribute('position')
  if (!positions || positions.count < 3 || positions.count % 3 !== 0) throw new Error('Invalid STL geometry')
  geometry.rotateX(-Math.PI / 2).center().computeBoundingSphere()
  const radius = geometry.boundingSphere?.radius ?? 0
  if (!Number.isFinite(radius) || radius <= 0) throw new Error('Invalid STL dimensions')
  geometry.scale(1 / radius, 1 / radius, 1 / radius)
  geometry.computeVertexNormals()

  const scene = new Scene()
  const mesh = new Mesh(geometry, new MeshLambertMaterial({ color: 0x6891c9, side: DoubleSide }))
  const light = new DirectionalLight(0xffffff, 1.65)
  light.position.set(1, 2, 3)
  scene.add(mesh, light, new AmbientLight(0xffffff, 0.65))

  const camera = new PerspectiveCamera(35, width / height, 0.01, 100)
  camera.position.set(2.4, 1.7, 2.8)
  camera.lookAt(mesh.position)
  const renderer = new SVGRenderer()
  renderer.setSize(width, height)
  renderer.setPrecision(2)
  const draw = () => {
    renderer.render(scene, camera)
    renderer.domElement.style.removeProperty('background-color')
  }

  const viewer = document.createElement('div')
  viewer.className = 'cy-stl'
  renderer.domElement.setAttribute('role', 'img')
  renderer.domElement.setAttribute('aria-label', tr('Modèle STL'))
  viewer.append(renderer.domElement)
  draw()

  if (interactive) {
    viewer.classList.add('cy-stl-interactive')
    viewer.tabIndex = 0
    viewer.title = tr('Faites glisser ou utilisez Ctrl et les flèches pour faire pivoter le modèle.')
    const controls = new OrbitControls(camera, viewer)
    controls.enablePan = false
    controls.enableZoom = false
    controls.keyRotateSpeed = 5
    controls.listenToKeyEvents(viewer)
    controls.addEventListener('change', draw)
  }
  return viewer
}

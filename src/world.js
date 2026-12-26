import { groundWreck, plantShadow, scrape } from "./rollover.js";
import { caveShade } from "./cave-mouth.js";
import { cloudDeck } from "./cloud-deck.js";
import { sediments } from "./deposits.js";
import { chassisShadow } from "./chassis-shadow.js";
import { bakeIrradiance, lightCircuit } from "./irradiance.js";
import { stuntCamera } from "./stunt-camera.js";
import { skyCamera } from "./sky-camera.js";
import { buildSkyway, clearDeck, liveries } from "./skyway-mesh.js";
import { viewRange } from "./range-layout.js";
import { hillwood } from "./hillwood.js";
import { skywayClouds, waterLevel } from "./valley.js";
import { shoreline } from "./water.js";
import cumulusUrl from "./cumulus.webp?url";
import { slipstream } from "./slipstream.js";
import { spectacle } from "./spectacle.js";
import { wheelGround } from "./wheel-ground.js";
import { gridCamera } from "./grid-camera.js";
import { landscapeVisibility } from "./sightlines.js";
import { panelFailure, debrisCopy, buckleAxle } from "./wreck.js";
import {
  cameraOcclusion,
  suspension,
  strike,
  settleBody,
  wheelAngle,
} from "./motion.js";
import {
  initialLevel,
  tablet,
  tabletProfile,
  reflectionBudget,
  webkit,
  safeMode,
  handheld,
} from "./device.js";
import { sunlight } from "./range-layout.js";
import {
  bakeCourseLight,
  showroomReflections,
  trackProbe,
} from "./reflections.js";
import { trafficBody } from "./traffic.js";
import { batchPanels } from "./panel-batches.js";
import { motorPool } from "./motorpool.js";
import { collectMotors, warmMotors } from "./showroom.js";
import { collectBodies, raceBody, warmBodies } from "./bodyshell.js";
import { builds } from "./race.js";
import { wake } from "./wake.js";
import {
  scenery,
  loadEnvironment,
  largeSurfaces,
  environment,
  isSurface,
  setSceneryDetail,
  shadowLayer,
} from "./scenery.js";
import {
  suppliesFX,
  crumple,
  straighten,
  prepareImpacts,
  dentQueue,
  impactPoint,
} from "./salvage.js";
import { pit, reflectiveFloor } from "./pit.js";
import { chooseBay } from "./bays.js";
import { terrace, panelLayer } from "./terrace.js";
import * as T from "three";
import { vehicle } from "./car.js";
import { assets, buildCircuit, preload, courseMaps } from "./land.js";
import { clamp, wrap } from "./race.js";
import { Ordnance } from "./ordnance.js";
import { finishPass } from "./finish.js";
import { crispMaps, farHaze } from "./crisp.js";
import { bakeSkylight } from "./skylight.js";
const V = T.Vector3,
  rand = Math.random,
  { sin, cos, abs, min, max } = Math;
const identity = new T.Quaternion();
function dispose(scene) {
  const geometries = new Set(),
    materials = new Set();
  scene.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    if (o.geometry) geometries.add(o.geometry);
    if (o.userData.lod)
      for (const geo of Object.values(o.userData.lod)) geometries.add(geo);
    if (o.material) materials.add(o.material);
  });
  for (const g of geometries) g.dispose();
  for (const m of materials) {
    if (m.map && !isSurface(m.map) && !Object.values(assets).includes(m.map))
      m.map.dispose();
    m.dispose();
  }
}
// Build small reusable HUD sprites once. Drawing shadowed glyphs and radial
// gradients at continuously changing sizes can stall the first combat frames.
function driverLabel(text, color) {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 64;
  const c = canvas.getContext("2d", { willReadFrequently: true });
  c.font = 'italic bold 32px "Barlow Condensed", Arial';
  c.textAlign = "center";
  c.fillStyle = color;
  c.shadowColor = "#000";
  c.shadowBlur = 5;
  c.shadowOffsetY = 2;
  c.fillText(text, 192, 44, 370);
  return canvas;
}
function glowSprite(color) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  const c = canvas.getContext("2d", { willReadFrequently: true });
  const gradient = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color + "00");
  c.fillStyle = gradient;
  c.fillRect(0, 0, 96, 96);
  return canvas;
}
// How firmly the camera is tied to the deck through a loop or a corkscrew.
function stuntHold(track, frame) {
  if (!frame.sky) return 0;
  let hold = 0;
  for (const a of track.sky.loops.concat(track.sky.rolls))
    hold = max(
      hold,
      clamp(min(frame.station - a.start + 24, a.end + 24 - frame.station) / 26),
    );
  return hold;
}
const chassisUp = new T.Vector3();
export class World {
  async init(kit = 0) {
    if (!tablet) crispMaps();
    farHaze();
    this.gl = new T.WebGLRenderer({
      canvas: document.querySelector("#ground"),
      antialias: !tablet,
      alpha: false,
      powerPreference: "high-performance",
    });
    // Reading the compile log blocks the frame in which a program is first
    // used, even when it is empty.
    this.gl.debug.checkShaderErrors = !!import.meta.env?.DEV;
    // On WebKit ports that ignore alpha:false, the composited WebGL
    // layer can be transparent despite a valid drawing buffer.
    this.transparentCanvas =
      tablet && this.gl.getContext().getContextAttributes()?.alpha;
    if (this.transparentCanvas) this.gl.domElement.dataset.composited = "";
    // Prioritize the selected car and garage lighting over terrain downloads.
    // Every device shows the same cars. Only a browser that has just run out
    // of graphics memory falls back to the compact bodies.
    const compact = safeMode;
    await Promise.all([
      collectBodies([kit], compact, 6500),
      preload(true),
      tablet ? null : loadEnvironment(),
    ]);
    if (!tablet) this.warmCircuit();
    warmBodies(compact).then(() => warmMotors(compact));
    this.gl.shadowMap.enabled = true;
    this.gl.shadowMap.type = T.PCFShadowMap;
    this.post = finishPass(this.gl);
    this.cam = new T.PerspectiveCamera(56, 1, 0.15, viewRange);
    this.sightRay = new T.Raycaster();
    this.sightOffset = new V();
    this.overlay = document.querySelector("#actors");
    this.ctx = this.overlay.getContext("2d");
    this.glows = new Map(
      ["#ff7425", "#ff9627", "#6ec4ff"].map((color) => [
        color,
        glowSprite(color),
      ]),
    );
    this.env = environment.hdr ?? null;
    this.orbit = 2.57;
    this.lift = 0.28;
    this.free = 0;
    this.fx = [];
    this.bits = [];
    this.shake = 0;
    this.resize(2073600);
  }
  warmCircuit() {
    this.terrainLoad ??= Promise.all([
      scenery(largeSurfaces(this.gl)),
      tablet ? null : courseMaps(),
    ])
      .then(() => {
        this.env = environment.hdr;
        return true;
      })
      .catch(() => {
        this.terrainLoad = null;
        return false;
      });
    return this.terrainLoad;
  }
  async loadCircuit() {
    const [ready] = await Promise.all([
      this.warmCircuit(),
      tablet ? courseMaps() : null,
    ]);
    if (!ready) throw Error("Course textures unavailable");
  }
  resize(budget, level = initialLevel, quality = 0) {
    this.auto = quality === 0;
    if (tablet) {
      this.profile = tabletProfile(level, quality, innerWidth * innerHeight);
      budget = this.profile.pixels;
      this.leanGraphics = !this.profile.probe;
    }
    const scale = min(
      Math.max(devicePixelRatio, budget >= 8294400 ? 1.35 : 1),
      Math.sqrt(budget / (innerWidth * innerHeight)),
    );
    const w = Math.max(1, Math.floor(innerWidth * scale));
    const h = Math.max(1, Math.floor(innerHeight * scale));
    // Switching shadow defines and output colour space mid-race makes
    // the driver compile the entire circuit while the player is moving.
    // Desktop auto keeps one pipeline, even on its lowest rung.
    if (!tablet) this.leanGraphics = this.auto && budget <= 920000;
    this.gl.shadowMap.enabled = tablet
      ? this.profile.shadows
      : this.auto || budget > 920000;
    if (w !== this.w || h !== this.h) {
      this.w = w;
      this.h = h;
      this.frame(w, h);
      this.cam.aspect = w / h;
      this.cam.updateProjectionMatrix();
    }
    // Particle sprites and labels use a separate, stable canvas. Avoid
    // refilling a Retina-sized transparent layer on every frame.
    const ratio =
      tablet && !this.transparentCanvas
        ? Math.min(1.14, devicePixelRatio)
        : scale;
    const ow = Math.max(1, Math.floor(innerWidth * ratio));
    const oh = Math.max(1, Math.floor(innerHeight * ratio));
    if (this.overlay.width !== ow || this.overlay.height !== oh) {
      this.overlay.width = ow;
      this.overlay.height = oh;
    }
  }
  // WebKit can drop a WebGL canvas from the page when its size changes during
  // a race, which left only the backdrop. Keep one buffer there, draw into its
  // corner and let CSS stretch that corner over the window.
  frame(w, h) {
    const canvas = this.gl.domElement;
    if (!webkit || tablet) {
      this.gl.setSize(w, h, false);
      return;
    }
    const area = innerWidth * innerHeight,
      most = min(Math.max(devicePixelRatio, 1), Math.sqrt(2880000 / area));
    const bw = Math.max(w, Math.floor(innerWidth * most)),
      bh = Math.max(h, Math.floor(innerHeight * most));
    if (canvas.width !== bw || canvas.height !== bh)
      this.gl.setSize(bw, bh, false);
    this.gl.setViewport(0, 0, w, h);
    canvas.style.width = (100 * bw) / w + "%";
    canvas.style.height = (100 * bh) / h + "%";
    canvas.style.inset = "auto auto 0 0";
  }
  // A fast login, paint change or race start can retire a model while
  // the GPU still has completion queries queued for its shader programs.
  // Only retain it for links already in flight, never for a later bay.
  retire(object) {
    if (!this.pendingLinks?.size) return dispose(object);
    Promise.allSettled([...this.pendingLinks]).then(() => dispose(object));
  }
  clear() {
    this.carShadow?.dispose();
    this.carShadow = null;
    this.releaseLight?.();
    this.releaseLight = null;
    this.skylight?.dispose();
    this.shore?.dispose();
    this.shore = null;
    this.skylight = null;
    this.post?.weather.value?.dispose();
    if (this.post) this.post.weather.value = null;
    this.volume?.dispose();
    this.volume = null;
    this.traffic = null;
    this.labels = null;
    this.dents = null;
    this.courseLight?.dispose();
    this.courseLight = null;
    this.reflection?.dispose();
    this.reflection = null;
    this.probe?.dispose();
    this.probe = null;
    this.floor?.getRenderTarget().dispose();
    this.floor = null;
    if (this.scene) this.retire(this.scene);
    this.sun?.shadow.dispose();
    this.fx = [];
    this.bits = [];
    this.shake = 0;
    this.scene = new T.Scene();
    this.scene.environment = this.env;
    this.scene.environmentIntensity = 0.82;
    const sun = (this.sun = new T.DirectionalLight(0xffdcc1, 3.55));
    sun.castShadow = true;
    sun.shadow.camera.layers.enable(shadowLayer);
    sun.shadow.mapSize.setScalar(tablet ? 1024 : 2048);
    Object.assign(sun.shadow.camera, {
      left: -32,
      right: 32,
      top: 32,
      bottom: -32,
      near: 1,
      far: 160,
    });
    sun.shadow.bias = -0.00032;
    sun.shadow.normalBias = 0.025;
    sun.shadow.radius = 2;
    this.scene.add(
      sun,
      sun.target,
      new T.HemisphereLight(0xd3e7ff, 0xbe765b, 0.74),
    );
    this.ctx.clearRect(0, 0, this.overlay.width, this.overlay.height);
  }
  garage(kit, col, equipped = {}) {
    if (!this.inGarage) {
      this.clear();
      this.inGarage = true;
      this.bay = chooseBay();
      this.openBay(this.bay);
      this.intro = 0;
      this.orbit = 2.23;
      this.lift = 0.23;
      this.cam.up.set(0, 1, 0);
    }
    if (this.model) {
      this.scene.remove(this.model);
      this.retire(this.model);
    }
    this.showKit = kit;
    const modelled = raceBody(kit);
    this.model = vehicle(
      kit,
      0,
      col,
      assets.wearplate,
      equipped,
      modelled && {
        ...modelled,
        probe: { texture: this.probe.texture, weight: { value: 0.65 } },
      },
    );
    if (!modelled && !safeMode) {
      const model = this.model;
      collectBodies([kit], false, 60000).then(() => {
        if (this.inGarage && this.model === model && raceBody(kit))
          this.garage(kit, col, equipped);
      });
    }
    this.model.userData.finish.tick({ v: 0 }, 0, false, this.bay === 2);
    if (modelled)
      showroomReflections(this.model.userData.mats, this.probe.texture);
    this.scene.add(this.model);
    this.shadow(this.model);
    // Races hold this card above an uneven road. On the flat garage floor it
    // hung in front of the tyres and cut off their lowest few centimetres.
    const contact = this.model.userData.contactShadow;
    contact.position.y = 0.004;
    contact.material.polygonOffset = true;
    this.warmBay();
  }
  // Link programs off the main thread. Drawing the garage straight away used
  // to freeze the page for several seconds on the way home from a race.
  linked(target, camera) {
    const saved = this.gl.getRenderTarget();
    let timer;
    try {
      this.gl.setRenderTarget(target);
      const pending = (this.pendingLinks ??= new Set());
      const link = Promise.race([
        this.gl.compileAsync(this.scene, camera),
        new Promise((done) => (timer = setTimeout(done, 20000))),
      ]).finally(() => {
        clearTimeout(timer);
        pending.delete(link);
      });
      pending.add(link);
      return link;
    } finally {
      this.gl.setRenderTarget(saved);
    }
  }
  // The last picture stays up while the menu keeps responding.
  warmBay() {
    const ticket = (this.bayTicket = {});
    const mirror = this.floor?.getRenderTarget?.();
    Promise.all([
      this.linked(null, this.cam),
      mirror ? this.linked(mirror, this.cam) : null,
    ])
      .catch(() => {})
      .then(() => {
        if (this.bayTicket === ticket) this.bayTicket = null;
      });
  }
  openBay(bay) {
    const scene = this.scene;
    this.floor = bay ? reflectiveFloor(scene, bay) : pit(scene, this.sun);
    // Capture once per garage visit, excluding the car and the floor mirror.
    this.probe = new T.WebGLCubeRenderTarget(
      tablet ? 128 : largeSurfaces(this.gl) ? 512 : 256,
      {
        generateMipmaps: true,
        minFilter: T.LinearMipmapLinearFilter,
        type: this.gl.extensions.has("EXT_color_buffer_float")
          ? T.HalfFloatType
          : T.UnsignedByteType,
      },
    );
    const probeCamera = new T.CubeCamera(0.1, 40, this.probe);
    probeCamera.position.set(0, 1, 0);
    probeCamera.layers.enable(panelLayer);
    // Concentrate the existing shadow budget on the stationary vehicle.
    if (bay) {
      const shadow = this.sun.shadow;
      Object.assign(shadow.camera, {
        left: -4.5,
        right: 4.5,
        top: 4.5,
        bottom: -4.5,
        near: 0.25,
        far: 28,
      });
      shadow.camera.updateProjectionMatrix();
      shadow.normalBias = 0.008;
    }
    const capture = async () => {
      scene.environment = this.env;
      await this.linked(this.probe, probeCamera.children[0]).catch(() => {});
      if (scene !== this.scene || !this.inGarage) return;
      const model = this.model;
      this.floor.visible = false;
      if (model) model.visible = false;
      scene.environment = this.env;
      probeCamera.update(this.gl, scene);
      this.floor.visible = true;
      if (model) model.visible = true;
      scene.environment = this.probe.texture;
      scene.environmentIntensity = bay === 1 ? 1.2 : bay === 2 ? 1.78 : 1.54;
      if (model) this.warmBay();
    };
    if (bay)
      terrace(scene, this.sun, bay, {
        active: () => scene === this.scene,
        capture,
        fallback: () => {
          const model = this.model;
          scene.remove(model);
          this.clear();
          this.bay = 0;
          this.openBay(0);
          this.scene.add(model);
        },
      });
    else capture();
  }
  shadow(obj, car) {
    const shadow = new T.Mesh(
      new T.PlaneGeometry(3.34, 6.2),
      new T.MeshBasicMaterial({
        map: assets.shadow,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
      }),
    );
    // Combine the contact patch of each wheel and the underbody shadow
    // in one draw. The shadow follows the axle positions of each chassis.
    const wheels = obj.userData.wheels;
    const positions = Array.from({ length: 3 }, (_, i) => {
      const wheel = wheels[i % (wheels.length / 2)];
      return new T.Vector2(abs(wheel.position.x), wheel.position.z);
    });
    // The bodywork overhangs both axles. The chase camera looks straight at
    // the ground under the tail, which stayed as bright as the open road.
    const hull = new T.Vector4(0.78, 1.86, 0, 0);
    if (!tablet) {
      obj.updateMatrixWorld(true);
      const box = new T.Box3(),
        part = new T.Box3(),
        inverse = obj.matrixWorld.clone().invert(),
        matrix = new T.Matrix4();
      obj.userData.shell.traverse((o) => {
        if (!o.isMesh || !o.visible || o.isInstancedMesh) return;
        o.geometry.computeBoundingBox();
        part
          .copy(o.geometry.boundingBox)
          .applyMatrix4(matrix.multiplyMatrices(inverse, o.matrixWorld));
        box.union(part);
      });
      if (!box.isEmpty()) {
        const half = clamp((box.max.z - box.min.z) / 2, 1.9, 2.55);
        hull.set(
          clamp((box.max.x - box.min.x) / 2, 0.8, 1.02) - 0.1,
          half - 0.12,
          clamp((box.max.z + box.min.z) / 2, -0.3, 0.3),
          1,
        );
      }
    }
    // Stretch just the down-sun edges of the existing contact quad.
    // The tyre contact positions remain in chassis metres on banked roads.
    const sunCast = new T.Vector3();
    const project = tablet && !!car?.id;
    if (project) {
      obj.userData.sunCast = sunCast;
      shadow.geometry.computeBoundingSphere();
      shadow.geometry.boundingSphere.radius += 4;
    }
    shadow.userData.tumble = new T.Vector2();
    shadow.material.customProgramCacheKey = () =>
      project ? "sun-contact" : "contact";
    shadow.material.onBeforeCompile = (shader) => {
      let surface =
        "#include <map_fragment>\n vec2 local=(vMapUv-.5)*vec2(3.34,-6.2);";
      if (project) {
        shader.uniforms.sunCast = { value: sunCast };
        const header = "uniform vec3 sunCast; varying vec2 patchPos;\n";
        shader.vertexShader =
          header +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
           vec2 extent=vec2(sunCast.x,-sunCast.y);
           transformed.xy+=extent*step(vec2(0.),extent*position.xy);
           patchPos=transformed.xy*vec2(1.,-1.);`,
          );
        shader.fragmentShader = header + shader.fragmentShader;
        surface = `vec2 footprint=patchPos/vec2(3.34,-6.2)+.5;
           diffuseColor*=texture2D(map,clamp(footprint,0.,1.));
           diffuseColor.a*=1.-smoothstep(.46,.50,max(abs(footprint.x-.5),abs(footprint.y-.5)));
           vec2 local=patchPos;
           // Soft-edged roof and bonnet project shorter than the underbody.
           vec2 q=abs(local-sunCast.xy*.64)-vec2(.66,1.39);
           float roof=1.-smoothstep(.08,.69,length(max(q,vec2(0.))));
           vec2 mid=abs(local-sunCast.xy*.31)-vec2(.79,1.81);
           float body=1.-smoothstep(.07,.46,length(max(mid,vec2(0.))));
           diffuseColor.a=max(diffuseColor.a,sunCast.z*max(roof*.87,body));`;
      }
      shader.uniforms.tumble = { value: shadow.userData.tumble };
      shader.uniforms.axles = { value: positions };
      shader.uniforms.hull = { value: hull };
      shader.fragmentShader =
        "uniform vec2 tumble;uniform vec2 axles[3];uniform vec4 hull;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
        ${surface}
        local.x=abs(local.x);
        float contactShade=0.;
        for(int j=0;j<3;j++){
          vec2 gap=(local-axles[j])*vec2(4.6,2.59);
          contactShade=max(contactShade,exp(-dot(gap,gap)));
        }
        diffuseColor.rgb=vec3(.002,.0026,.004);
        // The belly pan shades the space between the axles, including the
        // gap under the diffuser where the track used to show through.
        vec2 shellGap=max(abs(local)-vec2(.78,1.86),vec2(0.));
        float underbody=exp(-dot(shellGap*vec2(3.9,2.55),shellGap*vec2(3.9,2.55)));
        ${
          tablet
            ? ""
            : `// The overhang tapers at both bumpers. Roll off sky
        // occlusion before the edge and keep the tyre cores independent.
        vec2 edge=abs(vec2(local.x,local.y-hull.z))-hull.xy;
        vec2 skirt=max(edge+vec2(.39,.51),vec2(0.));
        float reach=length(skirt*vec2(1.17,.93));
        underbody=1.-smoothstep(.37,1.01,reach);
        underbody+=.08*exp(-reach*reach*1.9);
        diffuseColor.a*=.84;`
        }
        diffuseColor.a=max(max(.91*diffuseColor.a,underbody*.83),contactShade*.985);
        if(tumble.x>0.){
          // Turn four separate tyre contacts into a narrower roof patch.
          // A tumbling chassis casts a softer penumbra above the ground.
          float spread=clamp(tumble.y*.56,0.,1.);
          vec2 rim=max(abs(local)-vec2(.396,.91),vec2(0.));
          float roof=exp(-dot(rim,rim)*(3.1-1.82*spread));
          float penumbra=roof*(.88-.59*spread);
          diffuseColor.a=mix(diffuseColor.a,penumbra,smoothstep(0.,.26,tumble.x));
        }
        ${
          project
            ? ""
            : `// Let the penumbra reach zero inside the card, or its corners show.
        vec2 border=abs(vMapUv-.5);
        diffuseColor.a*=(1.-smoothstep(.31,.49,border.x))*(1.-smoothstep(.36,.49,border.y));`
        }
      `,
        );
    };
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.057;
    obj.userData.contactShadow = shadow;
    obj.add(shadow);
  }
  showroom(dt, home = false, login = false) {
    if (this.bayTicket) return;
    this.intro += dt;
    const portrait = this.cam.aspect < 1;
    const t = this.intro,
      k = Math.exp(-t * 2.25);
    this.inspectTime = Math.max(0, (this.inspectTime || 0) - dt);
    if (!home && !this.drag && !this.inspectTime) this.orbit += dt * 0.22;
    const a = home ? 2.36 + 0.238 * sin(t * 0.32) - 0.49 * k : this.orbit;
    const reserved = home || portrait ? 0 : this.shopEdge || 0.42;
    const d = home
      ? (portrait ? 5.85 : Math.max(7.05, 10.29 / this.cam.aspect)) - 0.42 * k
      : portrait
        ? Math.max(5.5, 8.8 * this.cam.aspect)
        : Math.max(7.22, 7.45 / ((1 - reserved) * this.cam.aspect));
    this.cam.position.set(
      d * sin(a),
      home ? 1.37 + 0.46 * cos(t * 0.45) + 0.6 * k : 0.73 + this.lift * d,
      d * cos(a),
    );
    this.cam.lookAt(0, this.showKit === 6 ? 1.18 : 0.73, 0);
    this.cam.fov = portrait
      ? Math.min(111, (2 * Math.atan(0.574 / this.cam.aspect) * 180) / Math.PI)
      : home
        ? 39
        : 42;
    this.cam.setViewOffset(
      this.w,
      this.h,
      portrait
        ? home
          ? 0.045 * this.w
          : 0
        : -this.w * (home ? 0.144 : reserved * 0.5),
      portrait
        ? this.h *
            (login ? 0.247 : home ? 0.15 : innerHeight <= 650 ? 0.28 : 0.254)
        : 0,
      this.w,
      this.h,
    );
    this.model.userData.shell.position.y = 0.002 * sin(t * 31);
    this.model.userData.updateSprings?.(false);
    this.cam.updateProjectionMatrix();
    this.gl.render(this.scene, this.cam);
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.overlay.width, this.overlay.height);
  }
  async start(race, col, sunlightMap, uploads) {
    this.clear();
    this.inGarage = false;
    this.model = null;
    this.race = race;
    this.dents = dentQueue();
    const track = race.track;
    const bodywork = Promise.all([
      collectBodies([race.player.kit], safeMode, 30000),
      collectBodies(
        race.cars.map((c) => c.kit),
        safeMode,
        handheld ? 25000 : 9000,
      ),
    ]);
    const motors = collectMotors(
      race.traffic.map((c) => c.spec),
      safeMode,
      handheld ? 20000 : 9000,
    );
    this.sunVector = new V(...sunlight[track.id]).normalize();
    const weather =
      !tablet && largeSurfaces(this.gl) ? this.post.weather : null;
    if (weather)
      weather.value = cloudDeck(this.post.vapour, this.sunVector, track.id);
    this.land = await buildCircuit(
      this.scene,
      track.ground,
      this.sunVector,
      this.gl.capabilities.maxTextureSize,
      this.post.vapour,
      weather,
      sunlightMap,
    );
    this.skyway = buildSkyway(track, assets.tar);
    clearDeck(this.scene, track, this.land.road);
    hillwood(this.scene, track, this.sunVector, this.land.clock, weather);
    // Batches along the road share one origin, so three.js cannot sort them by
    // distance. Draw cars and plants first, then the road, the roadside and
    // the rock scans. The dearest shaders then skip every covered pixel.
    this.scene.traverse((o) => {
      if (!o.isMesh || o.renderOrder || [o.material].flat()[0].transparent)
        return;
      if (o.name === "outcrop") o.renderOrder = 3;
      else if (o.name.startsWith("site-")) o.renderOrder = 2;
      else if (o.userData.trackStrip) o.renderOrder = 1;
    });
    this.scene.add(this.skyway.group);
    this.haze = this.scene.fog.density;
    this.clouds = skywayClouds(
      track,
      this.sunVector,
      await new T.TextureLoader().loadAsync(cumulusUrl),
    );
    this.scene.add(this.clouds);
    this.stream = slipstream(this.scene, track, tablet);
    this.spectacle = spectacle(
      this.scene,
      track,
      assets.tar,
      tablet,
      this.skyway.spill,
    );
    this.altitude = 0;
    if (uploads) await uploads;
    this.land.cull = landscapeVisibility(this.scene, this.sun);
    this.courseLight = bakeCourseLight(
      this.gl,
      this.land.sky,
      track.id,
      tablet ? 128 : 256,
    );
    if (this.courseLight) this.scene.environment = this.courseLight.texture;
    if (tablet || (this.gl.shadowMap.enabled && largeSurfaces(this.gl)))
      this.skylight = bakeSkylight(this.gl, this.scene, this.sunVector, tablet);
    if (this.land.shore && this.skylight)
      this.land.shore.value = this.shore = shoreline(
        this.gl,
        this.skylight.capture,
        waterLevel[track.id] ?? (track.id === 3 ? -8 : -3),
        track.ground.frames
          .filter((_, i) => i % 6 === 0 && track.ground.at(i).deck)
          .map((f) => [f.p.x, f.p.z]),
      );
    // Keep fine guardrail shadows on bright tracks and diffuse them under cloud.
    this.sun.shadow.radius = [1.28, 1.52, 2.45, 1.86, 1.74, 1.29][track.id];
    this.sun.shadow.normalBias = 0.019;
    const across = new V()
      .crossVectors(this.sun.up, this.sunVector)
      .normalize();
    this.shadowAxes = [across, new V().crossVectors(this.sunVector, across)];
    this.scene.environmentIntensity = 0.59;
    this.sun.intensity = tablet ? 3.98 : 4.7;
    this.sun.color.set(0xffc893);
    if (track.id > 0) {
      this.scene.environmentIntensity =
        track.id === 2 ? (tablet ? 0.51 : 0.86) : tablet ? 0.46 : 0.6;
      this.sun.color.set(
        track.id === 2 ? 0xdce8ff : tablet ? 0xffb36b : 0xffcb94,
      );
      this.sun.intensity = track.id === 2 ? 1.48 : tablet ? 2.72 : 3.9;
    }
    if (track.id >= 3) {
      this.sun.color.set([0xd3eaff, 0xffdfa1, 0xfff4da][track.id - 3]);
      this.sun.intensity = (tablet ? [2.18, 3.22, 3.31] : [3.05, 3.7, 4.4])[
        track.id - 3
      ];
      if (!tablet && track.id === 3) this.sun.intensity = 3.9;
      this.scene.environmentIntensity = (
        tablet ? [0.68, 0.67, 0.72] : [0.64, 0.86, 0.66]
      )[track.id - 3];
      this.scene.children
        .find((o) => o.isHemisphereLight)
        .groundColor.set([0xa6d7f9, 0x68805c, 0xfbdd99][track.id - 3]);
      this.darkness = 0;
    }
    if (track.id === 2) {
      const skyLight = this.scene.children.find((o) => o.isHemisphereLight);
      skyLight.color.set(0xd1e3ff);
      skyLight.groundColor.set(0x49596c);
      skyLight.intensity = 0.93;
    }
    this.wake = wake(
      this.scene,
      track,
      this.post.vapour,
      largeSurfaces(this.gl),
      this.sunVector,
    );
    this.ordnance = new Ordnance(this.scene, race, this.wake);
    this.shock = null;
    this.kickback = 0;
    this.kickRate = 0;
    this.recoilYaw = 0;
    this.muzzleLight = null;
    this.lean = 0;
    this.corner = 0;
    this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.cam.clearViewOffset();
    this.cam.fov = 52 + max(0, 1 - this.cam.aspect) * 18;
    this.labels = race.cars.map((car) =>
      car.id
        ? [driverLabel(car.name, "#fff"), driverLabel(car.name, "#77efff")]
        : null,
    );
    this.bodies = race.cars.map(suspension);
    this.models = [];
    await bodywork;
    // The reflection cube is created after the cars; share a slot for it.
    const localProbe = { texture: null, weight: { value: 0 } };
    const fitted = (kit) => {
      const body = raceBody(kit);
      return body && { ...body, probe: localProbe };
    };
    let batchStart = performance.now();
    for (const c of race.cars) {
      if (tablet && performance.now() - batchStart > 50) {
        await new Promise(requestAnimationFrame);
        batchStart = performance.now();
      }
      const car = vehicle(
        c.kit,
        c.id,
        c.id ? (col === c.id ? 0 : c.id) : col,
        assets.wearplate,
        c.id ? c.equipped : race.equipped,
        fitted(c.kit),
      );
      if (c.special && car.userData.roofTips)
        c.special.tips = car.userData.roofTips;
      if (!c.id) c.primaryTip = car.userData.primaryTip;
      // Fade only the car blocking the chase camera. One discard pattern across
      // all its surfaces avoids stacking translucent windows, doors and body panels.
      if (c.id) {
        const materials = new Set();
        car.traverse((o) => {
          if (o.isMesh) materials.add(o.material);
        });
        for (const m of materials) {
          const original = m.onBeforeCompile.bind(m);
          const cacheKey = m.customProgramCacheKey();
          m.customProgramCacheKey = () => cacheKey + "-occlusion";
          m.onBeforeCompile = (shader, renderer) => {
            original(shader, renderer);
            shader.fragmentShader = shader.fragmentShader.replace(
              "#include <clipping_planes_fragment>",
              `
              #include <clipping_planes_fragment>
              if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
            `,
            );
          };
        }
        car.userData.occluders = materials;
        car.userData.detail ??= trafficBody(car, largeSurfaces(this.gl));
      }
      prepareImpacts(car.userData.shell);
      car.userData.syncPanels = batchPanels(car, tablet);
      this.shadow(car, c);
      // Fill depth under the chase camera before shading the road and
      // terrain hidden by the player's car. Keep glass in the transparent pass.
      if (!c.id)
        car.traverse((o) => {
          if (o.isMesh && !o.material.transparent) o.renderOrder = -1;
        });
      this.scene.add(car);
      this.models.push(car);
    }
    this.cam.up.set(0, 1, 0);
    // Register all lights before selecting the reflection layer. A single
    // missing point light would compile a second set of scenery shaders
    // as each new structure entered the cube camera.
    this.light = new T.PointLight(0xff6a10, 0, 18, 1.65);
    this.scene.add(this.light);
    if (tablet)
      this.carShadow = chassisShadow(this.models[0], this.land.road, this.gl);
    this.faceBudget = reflectionBudget();
    this.reflection = trackProbe(
      this.gl,
      this.scene,
      this.land,
      this.models,
      largeSurfaces(this.gl),
    );
    localProbe.texture = this.reflection.texture;
    localProbe.weight = this.reflection.weight;
    this.traffic = motorPool(
      this.scene,
      race,
      assets,
      this.reflection,
      await motors,
    );
    this.items = suppliesFX(this.scene, race, this.models, this.sunVector);
    if (!tablet && this.skylight) {
      this.volume = bakeIrradiance(
        this.gl,
        this.skylight,
        this.sunVector,
        track.id,
      );
      this.releaseLight = lightCircuit(
        this.scene,
        this.volume,
        this.skylight,
        track.id,
      );
      this.skylight.volume = true;
    }
    this.lastLook = null;
    this.camX = race.player.x;
    this.pull = this.pullRate = 0;
    this.lastV = 0;
    this.rush = 0;
    this.ignition = 0;
    this.effectsTime = 0;
    await this.post.prepare(this.scene, this.cam);
    this.draw(0, false);
  }
  spark(pos, v, kind, duration, size) {
    if (this.fx.length > 420) return;
    this.fx.push({
      pos: pos.clone(),
      v,
      kind,
      duration,
      size,
      age: 0,
      seed: rand(),
    });
  }
  event(name, e) {
    this.ordnance.event(name, e);
    const g = this.race,
      c = e.c;
    if (name === "boost" && c === g.player) this.ignition = 1;
    if (name === "impact" && (e.rocket || e.kind === "shell")) {
      const distance = e.p.distanceTo(g.pos(g.player));
      if (distance < 53)
        this.shock = {
          pos: e.p.clone(),
          age: 0,
          life: 0.329,
          strength: 1.43 * Math.max(0.23, 1 - distance / 55),
        };
      this.shake = Math.max(this.shake, 0.35 * Math.max(0, 1 - distance / 41));
      this.light.intensity = 154;
      this.light.color.set(0xff9621);
      this.light.position.copy(e.p).addScaledVector(g.track.at(e.s).u, 1.13);
    }
    if (!c && name !== "shot") return;
    if (c?.spec) {
      if (name === "hit") this.traffic.hit(e);
      if (name === "wreck" && abs(g.gap(g.player, c)) < 52) {
        this.light.color.set(0xff6015);
        this.light.position.copy(g.pos(c, 1.8));
        this.light.intensity = 140;
        this.shock = { pos: g.pos(c), age: 0, life: 0.4, strength: 1.33 };
      }
      return;
    }
    const obj = this.models[c?.id ?? e.owner.id];
    if (name === "respawn") this.bodies[c.id] = suspension(c);
    if (name === "hit" && e.kind !== "burn")
      strike(this.bodies[c.id], c, e.part, e.amount);
    if (name === "activate") this.items.activate(c, e.type);
    if (name === "pickup") {
      // Launch from the actual rim, including an off-centre pickup.
      const station = e.pad?.s ?? c.s;
      const x = e.pad?.x ?? c.x;
      const frame = g.track.at(station),
        pos = g.track.point(station, x, 0.28);
      const tint = {
        weapon: 0xffad2f,
        repair: 0x64f990,
        shield: 0x44beff,
        emp: 0xb886ff,
      }[e.type];
      this.light.color.set(tint);
      this.light.position.copy(pos).addScaledVector(frame.u, 0.46);
      this.light.intensity = 19;
      const count = this.reducedMotion ? 8 : 28;
      for (let i = 0; i < count; i++) {
        const angle = ((i + 0.4 * rand()) * Math.PI * 2) / count;
        const lateral = cos(angle),
          ahead = sin(angle);
        const pos = g.track.point(
          station + ahead * 1.04,
          x + lateral * 1.04,
          0.12,
        );
        const v = frame.f
          .clone()
          .multiplyScalar(c.v * (0.47 + 0.3 * rand()) + ahead * 3)
          .addScaledVector(frame.u, 2.1 + rand() * 5.3)
          .addScaledVector(frame.r, lateral * (4.1 + rand() * 4.7));
        this.ordnance.chip(
          pos,
          v,
          station + ahead * 1.04,
          "pickup",
          0.24 + rand() * 0.21,
          tint,
        );
      }
    }
    if (name === "block") {
      this.items.block(c, e.impact, e.source);
      this.light.color.set(0x53bcff);
      this.light.position.copy(e.impact || g.pos(c, 1.9));
      this.light.intensity = 21;
    }
    if (name === "shed") {
      const item = e.wheel ?? obj.userData.parts[e.part];
      if (!item || !item.visible) return;
      if (!e.wheel) {
        const data = obj.userData;
        if (
          item.userData.buckled &&
          c.hp > 0 &&
          (e.part === "hood" || (c.wounds[e.part] || 0) < 70)
        )
          return;
        if (
          !panelFailure(
            item,
            data.lastHit ?? new V(0.22, 0.9, -1.35),
            data.lastKind,
            c.wounds[e.part] || 0,
            !c.hp,
          ) ||
          // A bare engine bay reads as a missing nose. The bonnet stays on
          // its hinges, bent, until the car is wrecked.
          (e.part === "hood" && c.hp > 0)
        ) {
          item.userData.buckled = !!c.hp;
          return;
        }
      }
      const part = debrisCopy(item);
      item.visible = false;
      obj.updateMatrixWorld(true);
      item.getWorldPosition(part.position);
      item.getWorldScale(part.scale);
      item.getWorldQuaternion(part.quaternion);
      this.scene.add(part);
      const frame = g.track.at(c.s),
        side =
          e.part === "left"
            ? -1
            : e.part === "right"
              ? 1
              : rand() > 0.5
                ? 1
                : -1;
      const v = frame.f
        .clone()
        .multiplyScalar(c.v * 0.74)
        .addScaledVector(frame.r, side * (2 + rand() * 4))
        .addScaledVector(frame.u, (e.wheel ? 8 : 3) + rand() * 5);
      this.bits.push({
        owner: c,
        part,
        v,
        s: c.s,
        age: 0,
        spin: new V(rand() * 8 - 4, side * 5, rand() * 7 - 3),
      });
      return;
    }
    if (name === "respawn") {
      // Parts share the car's shader uniforms and vertex buffers. Retire
      // them before restoring the finish and factory skin on respawn.
      this.bits = this.bits.filter((bit) => {
        if (bit.owner !== c) return true;
        this.scene.remove(bit.part);
        return false;
      });
      obj.userData.lost = 0;
      obj.userData.finish.reset();
      obj.userData.wreckOrigin =
        obj.userData.lastHit =
        obj.userData.lastKind =
          null;
      this.dents.reset(obj);
      straighten(obj);
      obj.userData.syncPanels?.(true);
      return;
    }
    if (name === "shot") {
      if (e.special) {
        if (e.owner.id) return;
        this.kickRate = e.rocket ? 13 : e.kind === "gun" ? 2.3 : 4;
        this.shake = Math.max(this.shake, e.rocket ? 0.16 : 0.035);
        return;
      }
      if (!e.rocket) {
        const gun = obj.userData.guns[e.side];
        gun.position.z =
          gun.userData.home +
          (e.kind === "flame"
            ? 0.014
            : {
                gun: 0.176,
                twin: 0.23,
                scatter: 0.29,
                shell: 0.32,
                rail: 0.28,
              }[e.kind] || 0.19);
        gun.quaternion
          .copy(obj.quaternion)
          .invert()
          .multiply(
            new T.Quaternion().setFromUnitVectors(new V(0, 0, -1), e.d),
          );
      }
      if (!e.owner.id) {
        this.kickRate = e.rocket
          ? 15
          : {
              flame: 1.05,
              gun: 7.5,
              scatter: 16,
              rail: 16,
              shell: 18,
              laser: 10,
              pulse: e.pulseIndex === 2 ? 11 : 7,
              twin: 11,
            }[e.kind] || 5.2;
        this.shake = max(this.shake, e.rocket ? 0.104 : 0.032);
        const power = this.kickRate / 18;
        this.recoilYaw = clamp(
          this.recoilYaw + power * e.side * 0.008,
          -0.012,
          0.012,
        );
        this.muzzleLight = { age: 0, side: e.side, power, kind: e.kind };
      }
      return;
    }
    const pos = g.pos(c);
    if (name === "hit" || name === "wreck") {
      if (!c.id) this.shake = name === "wreck" ? 0.49 : c.hitForce * 0.235;
      else if (e.source === g.player)
        this.shake = max(this.shake, 0.113 * c.hitForce);
      const frame = g.track.at(c.s);
      if (name === "hit") {
        if (e.source === g.player && c.id && e.kind !== "flame") {
          const energy = clamp(e.amount / 34, 0.23, 1);
          this.shock = {
            pos: e.impact || pos,
            age: 0,
            life: 0.157 + energy * 0.096,
            strength: 0.24 + energy * 0.74,
          };
          this.kickRate = max(
            -5,
            this.kickRate - Math.min(4, 0.91 + energy * 3.6),
          );
        }
        pos.addScaledVector(
          frame.r,
          e.part === "left" ? -1 : e.part === "right" ? 1 : 0,
        );
        pos.addScaledVector(
          frame.f,
          e.part === "front" ? 2 : e.part === "rear" ? -2 : 0,
        );
        obj.position.copy(g.pos(c, 0));
        obj.quaternion.copy(frame.q);
        obj.rotateY(-c.yaw);
        obj.updateMatrixWorld(true);
        obj.userData.lost = Math.min(
          c.maxHP - c.hp,
          (obj.userData.lost || 0) + e.amount,
        );
        if (e.kind !== "burn") {
          const side = e.part === "left" || e.part === "right";
          if (!e.impact && e.source && Number.isFinite(e.source.s)) {
            if (side)
              pos.addScaledVector(
                frame.f,
                clamp(g.gap(c, e.source) * 0.5, -1.6, 1.6),
              );
            else
              pos.addScaledVector(
                frame.r,
                clamp((e.source.x - c.x) * 0.5, -0.87, 0.87),
              );
          }
          const target = e.impact || pos;
          const center = g.pos(c, c.height * 0.49);
          const point = impactPoint(obj.userData.shell, target, center);
          const local = obj.userData.shell.worldToLocal(point.clone());
          obj.userData.lastHit = local;
          obj.userData.lastKind = e.kind;
          const slide = side
            ? (c.v - (e.source?.v ?? 0)) / 26
            : (c.side - (e.source?.side ?? 0)) / 8;
          obj.userData.finish.hit(local, e.kind, e.amount, slide);
          if (e.kind !== "flame" && e.kind !== "pulse")
            crumple(obj, point, e.amount, e.part, e.kind, this.dents);
        }
        if (c.hp && c.parts.includes(e.part) && c.wounds[e.part] >= 70)
          this.event("shed", { c, part: e.part });
        if (e.amount > 15 || e.impact) {
          this.light.position.copy(e.impact || pos);
          this.light.color.set(
            { laser: 0x39dfff, rail: 0xc494ff, pulse: 0x48ffd6 }[e.kind] ||
              0xff9947,
          );
          this.light.intensity =
            e.kind === "contact" ? 3 : e.amount > 14 ? 18 : 4;
        }
      } else {
        if (pos.distanceTo(g.pos(g.player)) < 51)
          this.shock = {
            pos: pos.clone(),
            age: 0,
            life: 0.423,
            strength: 1.54,
          };
        const data = obj.userData;
        data.wreckOrigin = data.finish.wreck(e.kind);
        // Revisit sections breached earlier, before this final impact.
        for (const [part, panel] of Object.entries(data.parts)) {
          if (panel.visible && panel.userData.buckled) {
            panel.userData.buckled = false;
            this.event("shed", { c, part });
          }
        }
        if (c.id) data.detail(0, false, true);
        const wheel = buckleAxle(data.wheels, data.wreckOrigin, e.kind);
        if (wheel) {
          this.event("shed", { c, wheel });
          const hub = data.knuckle,
            hand = Math.sign(wheel.position.x);
          hub.position.copy(wheel.position);
          hub.position.y -= 0.078;
          hub.rotation.set(0.1, hand > 0 ? 0.12 : Math.PI - 0.12, hand * -0.29);
          hub.scale.setScalar(
            (wheel.userData.radius || wheel.position.y) / 0.442,
          );
          hub.visible = true;
        }
        for (const gun of Object.values(data.guns))
          this.event("shed", { c, wheel: gun });
        this.light.color.set(0xff6015);
        this.light.position.copy(pos).addScaledVector(frame.u, 2);
        this.light.intensity = 160;
      }
    }
  }
  // Blend out of the chase camera in track space. The side is fixed at
  // the line, so drifting across the centre never reverses the camera move.
  runoutCamera(origin, target, frame) {
    const p = this.race.player,
      cam = this.cam;
    const slide = T.MathUtils.smoothstep(p.runout, 0.26, 3.98);
    const portrait = clamp((1.22 - cam.aspect) / 0.76);
    const inside = p.finishLane < 0 ? 1 : -1;
    const focus = this.race.pos(p, p.height * 0.53);
    const distance = 1 + portrait * 0.74 + max(0, p.height - 1.6) * 0.185;
    const end = focus
      .clone()
      .addScaledVector(frame.f, -(5.96 - 2.25 * slide) * distance)
      .addScaledVector(frame.r, inside * (4.96 - portrait * 0.82) * slide)
      .addScaledVector(frame.u, 0.66 + 0.82 * portrait + 0.57 * (1 - slide));
    origin.lerp(end, slide);
    // Pull focus forward with the boom, avoiding a sudden pan at the end.
    target.lerp(focus.addScaledVector(frame.f, 0.45), 1 - (1 - slide) ** 4);
    return slide;
  }
  aimPoint(u, v) {
    const c = this.race.player;
    const ray = this.sightRay;
    ray.setFromCamera({ x: u * 2 - 1, y: 1 - v * 2 }, this.cam);
    // Zero the two barrels against the track, without reading any opponent coordinates.
    const r = ray.ray,
      track = this.race.track,
      point = new V();
    let s = c.s;
    for (let d = this.follow + 3; d <= this.follow + 105; d += 1) {
      r.at(d, point);
      const f = track.at(s);
      const offset = this.sightOffset.subVectors(point, f.p);
      s += offset.dot(f.f);
      if (offset.dot(f.u) < 0.91) return point;
    }
    return r.at(this.follow + 85, point);
  }
  direction(u, v, rocket = false, point = this.aimPoint(u, v)) {
    const c = this.race.player;
    const muzzle =
      !rocket && c.special?.selected
        ? this.race.socket(c, 0)
        : this.race.muzzle(c, rocket ? 0 : c.barrel);
    return new V().subVectors(point, muzzle).normalize();
  }
  // Light, sparks and displaced air for the acts of the suspended course.
  stunt(name, { c, mega }) {
    const g = this.race,
      own = c === g.player,
      frame = g.track.at(c.s);
    if (name === "booster") {
      // Keep the signal on the deck. The drive must not enqueue a
      // pressure wave, shake the camera or retrigger nitro ignition.
      this.light.color.set(liveries[g.track.id].lamp);
      this.light.position.copy(g.pos(c, 0.42)).addScaledVector(frame.f, -1.65);
      this.light.intensity = own ? 11 : 5;
      return;
    }
    this.spectacle.stunt(name, { c, mega }, own);
    if (name === "launch" && mega) {
      if (own) {
        this.kickRate = 14;
        this.shake = Math.max(this.shake, 0.12);
        this.light.color.set(0xff8a34);
        this.light.position.copy(g.pos(c, 2)).addScaledVector(frame.f, -2);
        this.light.intensity = 90;
      }
      this.scatter(c, 26, 3);
    } else if (name === "land" && mega) {
      this.scatter(c, own ? 90 : 34, 8);
      if (!own) return;
      this.shake = Math.max(this.shake, 0.46);
      this.kickRate = -6;
      this.shock = {
        pos: g.pos(c, 0.2),
        age: 0,
        life: 0.46,
        strength: 1.5,
      };
      this.light.color.set(0xffa45c);
      this.light.position.copy(g.pos(c, 0.7));
      this.light.intensity = 96;
    } else if (name === "loopExit") this.scatter(c, 18, 3);
  }
  // Grinding sparks from the underbody, thrown back along the deck.
  scatter(c, count, spread) {
    const g = this.race,
      frame = g.track.at(c.s);
    for (let i = 0; i < count; i++) {
      const side = (rand() * 2 - 1) * 0.92;
      this.ordnance.chip(
        g.track.point(c.s - 1.6 + rand() * 3, c.x + side, 0.12),
        frame.f
          .clone()
          .multiplyScalar(c.v * (0.45 + 0.42 * rand()))
          .addScaledVector(frame.r, side * spread + (rand() - 0.5) * 3)
          .addScaledVector(frame.u, 1 + rand() * spread * 0.9),
        c.s,
        "spark",
        0.22 + rand() * 0.62,
      );
    }
  }
  touchdown({ c, impact, dirt }) {
    const body = this.bodies[c.id];
    // Wheels stay in contact. The sprung mass absorbs vertical speed.
    body.liftRate = -1.1 - 3.27 * impact;
    body.pitchRate = -0.26 - 0.68 * impact;
    const frame = this.race.track.at(c.s);
    for (const side of [-1, 1]) {
      for (const fore of [-1, 1]) {
        const pos = this.race.track.point(
          c.s + fore * 1.39,
          c.x + side * 0.89,
          0.13,
        );
        const velocity = frame.r
          .clone()
          .multiplyScalar(side * (2 + impact * 3))
          .addScaledVector(frame.u, 0.92 + impact * 1.44)
          .addScaledVector(frame.f, c.v * 0.18);
        this.wake.puff(
          pos,
          velocity,
          dirt ? 2.78 : 1.64,
          (dirt ? 0.43 : 0.21) * impact,
          dirt ? 0xdba67a : 0xbec8d2,
          dirt ? 0.61 : 0.33,
        );
      }
    }
  }
  draw(dt, shake, look = false) {
    const shadows = this.gl.shadowMap.enabled && !this.leanGraphics;
    const adaptive = this.auto && (tablet ? this.profile.probe > 0 : shadows);
    if (!tablet) {
      // Keep a valid depth texture on the grid. Route subsequent lookups
      // outside the PCF footprint when the sun pass is suspended. Three
      // rebuilds the light matrix on the first full-quality frame.
      const shadow = this.sun.shadow;
      shadow.autoUpdate = !this.leanGraphics || !shadow.map;
      shadow.intensity = this.leanGraphics ? 0 : 1;
      if (!shadow.autoUpdate) {
        shadow.matrix.elements.fill(0);
        shadow.matrix.elements[12] = 2;
        shadow.matrix.elements[15] = 1;
      }
    }
    const frameStart = adaptive ? performance.now() : 0;
    this.dents.draw(1.45);
    const g = this.race,
      track = g.track,
      p = g.player;
    const f = track.at(p.s),
      pos = g.pos(p, 0),
      camera = this.cam;
    this.shake *= Math.exp(-9 * dt);
    this.light.intensity *= Math.exp(-5 * dt);
    if (this.light.intensity < 0.37) this.light.intensity = 0;
    for (const c of g.cars) {
      const obj = this.models[c.id],
        { wheels, shell, mats } = obj.userData;
      const bodyPose = c.wreck || c;
      const a = track.at(bodyPose.s);
      obj.position.copy(track.point(bodyPose.s, bodyPose.x));
      obj.position.y += c.air;
      obj.quaternion
        .copy(a.q)
        .slerp(track.at(bodyPose.s + 1).q, bodyPose.s - Math.floor(bodyPose.s));
      if (c.flight) obj.rotateX(c.flight.angle - Math.asin(a.f.y));
      const contact = obj.userData.contactShadow;
      contact.visible = !c.flight && !(obj.userData.fade > 0.45);
      // The deck is pulled forward to cover the road at both junctions.
      // Pull the shadow by as much, or the deck hides it at a low angle.
      contact.material.polygonOffset = !!a.sky;
      if (c.spinAir) {
        // Barrel rolls turn about the centre of mass, not the tyres.
        const centre = c.height * 0.46;
        obj.translateY(centre);
        obj.rotateZ(-c.spinAir);
        obj.translateY(-centre);
      }
      obj.rotateY(-bodyPose.yaw);
      const sunCast = obj.userData.sunCast;
      if (sunCast) {
        const up = this.sunVector.dot(a.u);
        const length = -Math.min(4, c.height / Math.max(0.18, up));
        const across = length * this.sunVector.dot(a.r);
        const forward = length * this.sunVector.dot(a.f);
        const cs = cos(bodyPose.yaw),
          sn = sin(bodyPose.yaw);
        sunCast.set(
          across * cs - forward * sn,
          -forward * cs - across * sn,
          shadows || c.dead || a.cave
            ? 0
            : 0.62 * clamp(up * 6) * clamp(this.sun.intensity / 3),
        );
        if (!sunCast.z) sunCast.setScalar(0);
      }
      const gap = g.gap(p, bodyPose);
      obj.visible = (!c.finish || c.runout < 9) && (!c.id || abs(gap) < 200);
      if (c.id) {
        const behind = look ? gap : -gap;
        const fade = cameraOcclusion(behind, bodyPose.x - p.x, c.halfWidth);
        obj.userData.fade = Math.max(
          fade,
          c.finish ? clamp((c.runout - 8) * 1.15) : 0,
        );
        for (const material of obj.userData.occluders)
          material.opacity = 1 - 0.88 * obj.userData.fade;
      }
      obj.userData.equip(c.weapon);
      for (const gun of Object.values(obj.userData.guns)) {
        gun.position.z += (gun.userData.home - gun.position.z) * clamp(dt * 16);
        gun.quaternion.slerp(identity, clamp(dt * 6));
        gun.visible = !c.dead;
      }
      const dirt = a.dirt;
      const body = this.bodies[c.id];
      settleBody(
        body,
        c,
        a,
        builds[c.kit].travel * (obj.userData.damping ?? 1),
        dt,
        track.id === 3,
      );
      if (c.dead) {
        const t = 2.25 - c.dead;
        groundWreck(obj, c);
        scrape(obj, c, track, this.ordnance, this.wake);
        if (t > 0.42 && !obj.userData.secondary) {
          obj.userData.secondary = true;
          this.ordnance.event("impact", {
            rocket: true,
            secondary: true,
            s: c.s,
            p: shell.localToWorld(obj.userData.wreckOrigin.clone()),
          });
        }
      } else obj.userData.secondary = false;
      if (c.burn && !c.dead && obj.visible && rand() < dt * 29) {
        const origin = obj.userData.lastHit
          ? shell.localToWorld(obj.userData.lastHit.clone())
          : g.track.point(c.s + 1.16, c.x + 0.54, 1.08);
        this.ordnance.flame(origin, 0.241 + rand() * 0.17, a.f, c.v);
      }
      if (
        !c.dead &&
        c.parts.length > 1 &&
        obj.visible &&
        rand() < dt * 19 &&
        c.v > 19
      ) {
        const origin = g.track.point(c.s - 2.07, c.x + 0.72 * c.hitSide, 0.132);
        for (let i = 0; i < 4; i++)
          this.ordnance.chip(
            origin,
            a.f
              .clone()
              .multiplyScalar(c.v * 0.28)
              .addScaledVector(a.u, rand() * 2.6)
              .addScaledVector(a.r, rand() * 4 - 2),
            c.s - 2,
            "spark",
            0.13 + rand() * 0.26,
          );
      }
      shell.rotation.z = body.roll;
      shell.rotation.x = body.pitch;
      shell.position.y = body.lift;
      obj.userData.accessories?.(c, dt);
      if (!c.id) obj.userData.heat.value = c.dead ? 0 : c.heat;
      if (c.id) {
        // Use the eye distance, not the gap to the player's bumper. The
        // chase camera adds several metres at the crowded start and flips
        // sides in rear view. Keep close passes and damaged cars detailed.
        const eyeDistance =
          this.follow && this.lastLook === look
            ? obj.position.distanceTo(camera.position)
            : obj.position.distanceTo(pos);
        const detailDistance =
          eyeDistance *
          (tablet
            ? this.leanGraphics
              ? 3.8
              : 2.82
            : this.leanGraphics
              ? 2.6
              : 1.32);
        obj.userData.rackDetail?.(detailDistance, !!c.dead);
        obj.userData.detail(
          detailDistance,
          !c.dead && c.parts.length === 0,
          !!c.dead,
        );
      }
      // An intact distant shell is represented by the traffic mesh. Sync
      // the full panels on the same frame they first become visible again.
      if (obj.visible && shell.visible) obj.userData.syncPanels?.();
      obj.userData.finish.tick(
        c,
        dt,
        dirt && track.id !== 3,
        track.id === 2,
        a,
        track.id,
      );
      obj.userData.wear.value = 1 - c.hp / c.maxHP;
      if (!c.damage)
        obj.userData.lost = max(0, (obj.userData.lost || 0) - dt * 97);
      const wear = obj.userData.wear.value;
      mats.paint.color.setScalar(c.dead ? 0.48 : 1 - 0.12 * wear);
      mats.trim.color.setScalar(c.dead ? 0.54 : 1 - 0.16 * wear);
      mats.glass.color.setScalar(c.dead ? 0.58 : 1 - 0.09 * wear);
      obj.userData.setLamps(c, obj.userData.fade || 0);
      mats.paint.emissive.set(c.ghost ? 0x117799 : 0x000000);
      // The chassis follows the road at its centre. Crests, dips and banking
      // change along a wheelbase, so every tyre finds its own ground.
      const planted =
        obj.visible &&
        !c.flight &&
        !c.dead &&
        !c.air &&
        obj.position.distanceToSquared(camera.position) < 19600;
      if (!c.id) {
        const { tyreState, roadFilm } = obj.userData;
        tyreState.set(a.u.x, a.u.y, a.u.z, planted ? 1 : 0);
        const wet = track.id === 2;
        const loose = dirt || c.off;
        if (loose) {
          const pigment = sediments[track.id];
          roadFilm.x = pigment.r * 0.65;
          roadFilm.y = pigment.g * 0.65;
          roadFilm.z = pigment.b * 0.65;
        }
        // Pick-up and cleaning follow distance travelled, including the
        // transition back onto tarmac. Frozen or airborne wheels keep it.
        if (planted)
          roadFilm.w = T.MathUtils.lerp(
            roadFilm.w,
            wet ? -1 : loose ? 0.71 : 0,
            1 - Math.exp((-Math.abs(c.v) * dt) / (wet ? 4 : loose ? 12 : 55)),
          );
      }
      // Whatever all tyres have in common lifts the body, so in the hollow of
      // a loop the wheels don't climb into their arches.
      let heave = 0;
      if (planted) {
        for (const w of wheels)
          heave +=
            (w.userData.ground = wheelGround(
              track,
              obj,
              a,
              bodyPose,
              w.position,
            )) / wheels.length;
        obj.position.addScaledVector(
          chassisUp.set(0, 1, 0).applyQuaternion(obj.quaternion),
          heave,
        );
      }
      if (!c.dead) plantShadow(obj, heave);
      for (const w of wheels) {
        w.rotation.order = "YXZ";
        w.rotation.y =
          w.position.z < 0 ? -wheelAngle(c, builds[c.kit], w.position.x) : 0;
        if (c.dead) {
          const bend = w.userData.bend || 0;
          w.rotation.y += bend * 0.61;
          w.rotation.z = bend;
        }
        const radius = (w.userData.radius ??= w.position.y);
        const travel = builds[c.kit].travel;
        const station = c.s - w.position.z;
        const uneven = c.flight ? 0 : dirt && track.id !== 3 ? 0.021 : 0.0035;
        const droop = c.flight
          ? Math.min(1, Math.max(0, c.air) * 1.38) * 0.108 * travel
          : 0;
        // Loose ground only ever lets the tyre sink; it never lifts it.
        const sink =
          uneven *
          min(1, c.v / 17) *
          (0.5 - 0.5 * sin(0.72 * station + 0.48 * (c.x + w.position.x))) *
          min(1.2, travel);
        w.position.y =
          radius - droop - sink + (planted ? w.userData.ground - heave : 0);
        const tyreV = c.v * (1 - a.k * w.position.x);
        const slip = w.position.z > 0 ? c.scrub * 0.13 + c.thrust * 0.024 : 0;
        w.userData.rollRate = (tyreV * (1 + slip)) / radius;
        w.rotation.x =
          (w.rotation.x - dt * w.userData.rollRate) % (Math.PI * 2);
        const caliper = w.getObjectByName("caliper");
        if (caliper) {
          caliper.rotation.x = -w.rotation.x;
          caliper.position.set(
            caliper.position.x,
            0.196 * Math.sin(w.rotation.x),
            0.196 * Math.cos(w.rotation.x),
          );
        }
      }
      if (obj.visible) obj.userData.updateRims?.();
      obj.userData.updateSprings?.(c.dead);
      if (c.dead && Math.random() < dt * 30)
        this.spark(
          shell.localToWorld(obj.userData.wreckOrigin.clone()),
          new V(0, 3, 0),
          "smoke",
          1.5,
          3.4,
        );

      if (obj.position.distanceToSquared(pos) < 6400)
        this.wake.tyres(c, dt, obj);
    }
    this.lastLook = look;
    this.traffic.draw(dt, look);
    this.wake.traffic(this.traffic.fleet, this.models[0], dt);
    this.items.update(dt);
    this.land.line(g, this.models, this.traffic.fleet);
    this.skyway.update(g.t);
    this.stream.update(
      p,
      f,
      dt,
      !!(look || p.dead || p.finish || this.reducedMotion),
    );
    this.spectacle.update(
      g,
      this.models,
      this.sunVector,
      dt,
      this.reducedMotion,
    );
    if (track.id === 4) {
      this.darkness +=
        (caveShade(track.groundAt(p.s)) - this.darkness) *
        (1 - Math.exp(-dt * 11));
      this.sun.intensity = T.MathUtils.lerp(
        tablet ? 3.22 : 3.7,
        0.09,
        this.darkness,
      );
      this.scene.environmentIntensity = T.MathUtils.lerp(
        tablet ? 0.67 : 0.86,
        0.2,
        this.darkness,
      );
      this.scene.fog.color
        .set(0x879e93)
        .multiplyScalar(1 - 0.92 * this.darkness);
    }
    const cinematic =
      !look && !p.finish && !p.dead && !this.reducedMotion && shake;
    const opening = g.t < -0.5 && !look && !this.reducedMotion;
    const speed = clamp(p.v / 84),
      shakeSize = shake ? this.shake + speed * (f.dirt ? 0.032 : 0.006) : 0;
    // Magnetic acceleration can double road speed in a few frames. Let
    // the field of view catch up gradually without pitching the camera.
    const onDrive = p.launcher > 0;
    const thrust = clamp(
      (p.v - this.lastV) / max(0.008, dt) / 20,
      -1,
      onDrive ? 0 : 1,
    );
    this.lastV = p.v;
    // Critically damped chase mount, driven by measured longitudinal load.
    const response = 14 / Math.sqrt(p.mass);
    const decay = Math.exp(-dt * response);
    const delta = this.pull - thrust;
    const impulse = this.pullRate + response * delta;
    this.pull = thrust + (delta + dt * impulse) * decay;
    this.pullRate = (this.pullRate - response * dt * impulse) * decay;
    const lensRate = onDrive
      ? 4.5 - 3.45 * T.MathUtils.smoothstep(p.launcher, 0, 0.36)
      : 4.5;
    this.rush += (speed * speed - this.rush) * clamp(dt * lensRate);
    this.ignition *= Math.exp(-dt * 5.3);
    const burst = shake && !look && p.turbo ? this.ignition * p.thrust : 0;
    const damp = Math.exp(-dt * 34),
      force = this.kickRate + 34 * this.kickback;
    this.kickback = (this.kickback + dt * force) * damp;
    this.kickRate = (this.kickRate - 34 * dt * force) * damp;
    this.lean += (p.tail - this.lean) * min(1, dt * 5);
    this.camX += (p.x - this.camX) * -Math.expm1(-dt * 9);
    const turn =
      p.dead || p.finish || look
        ? 0
        : clamp(p.yaw * 2.45 + p.steer * 0.37 * clamp(p.v / 15), -1, 1);
    this.corner += (turn - this.corner) * -Math.expm1(-dt * 10);
    // Keep the nose visible when changing lanes. The camera used to lag
    // behind the outside rear tyre, cancelling the projected turn-in.
    const arc = look ? 0 : this.corner * min(1, camera.aspect * 1.2);
    const back = look ? -1 : 1;
    this.follow =
      6.72 +
      0.29 * abs(arc) +
      abs(this.lean) * 0.91 +
      (shake ? this.kickback : 0) +
      (p.dead ? 2.5 : 0) +
      max(0, p.height - 1.6) * 0.93 -
      0.62 * this.rush +
      0.56 * this.pull +
      p.thrust * 0.25 +
      burst * 0.94 +
      clamp(1.32 - camera.aspect) * 4;
    const head =
      2.74 +
      0.37 * abs(arc) +
      max(0, p.height - 1.48) * 1.37 -
      0.42 * this.rush -
      0.21 * this.pull +
      0.26 * speed +
      (p.dead ? 1.35 : 0);
    const origin = track.point(
      p.s - this.follow * back,
      clamp(
        p.x +
          clamp((this.camX - p.x) * 0.22, -0.32, 0.32) +
          arc * 0.42 +
          this.lean * 1.05,
        -7.68,
        7.68,
      ),
      head,
    );
    // Let the driver see a little further around the bend while turning in.
    const preview =
      !look && !p.flight && !p.inLoop ? clamp(p.steer * f.k * 84) * speed : 0;
    const target = track.point(
      p.s + back * (11 + 5 * speed + 3.7 * preview),
      p.x * 0.965 + p.side * 0.044 - arc * 0.33,
      0.52 - 0.16 * speed,
    );
    // Shorten lookahead on the inside of the loop to keep the car in frame.
    const ground = track.stunt?.span
      ? clamp(
          Math.min(
            (wrap(p.s, track.length) - track.stunt.start + 21) / 23,
            (track.stunt.start +
              track.stunt.span +
              21 -
              wrap(p.s, track.length)) /
              23,
          ),
        )
      : 0;
    const loop = max(ground, stuntHold(track, f));
    if (loop) {
      const followTarget = pos
        .clone()
        .addScaledVector(f.f, back * 9)
        .addScaledVector(f.u, 0.84);
      target.lerp(followTarget, loop);
    }
    if (p.flight?.guided) {
      // The centreline of the gap is the ballistic arc itself.
      origin.addScaledVector(f.u, p.air);
      target.addScaledVector(f.u, p.air);
    } else if (p.flight) {
      const t = clamp((p.s - p.flight.lip) / 8);
      const lift = clamp(p.air / 2.6);
      origin.y += (pos.y + head + 0.7 - origin.y) * t * lift;
      target.y += (pos.y - 1.53 - target.y) * t * lift;
      if (p.flight.miss) {
        origin.y = Math.max(origin.y, pos.y + 4);
        target.y = pos.y;
      }
    }
    const stunt = cinematic
      ? f.sky
        ? skyCamera(track, p, f, pos, origin, target, camera.aspect)
        : stuntCamera(track, p, f, pos, origin, target, camera.aspect)
      : null;
    const shot = opening
      ? gridCamera(track, p, g.t, camera.aspect, origin, target)
      : null;
    const slide = p.finish ? this.runoutCamera(origin, target, f) : 0;
    camera.position
      .copy(origin)
      .addScaledVector(
        f.r,
        shakeSize * (0.4 * sin(g.t * 68) + 0.24 * sin(g.t * 95)) * p.hitSide,
      )
      .addScaledVector(
        f.u,
        shakeSize * (0.34 * sin(g.t * 79) + 0.21 * sin(g.t * 121)) +
          (shake ? this.bodies[p.id].lift * 0.27 : 0),
      );
    camera.up.lerp(f.u, Math.max(loop, clamp(dt * 7 + 0.01))).normalize();
    camera.lookAt(target);
    this.recoilYaw *= Math.exp(-dt * 18);
    if (shake) {
      camera.rotateX(0.051 * this.kickback + this.bodies[p.id].pitch * 0.136);
      camera.rotateY(this.recoilYaw);
    }
    camera.rotateZ(
      (stunt?.roll ?? 0) -
        p.side * 0.0015 -
        arc * 0.018 -
        this.lean * 0.064 +
        (shake
          ? this.bodies[p.id].roll * 0.19 +
            p.hitSide * p.damage * p.hitForce * 0.052
          : 0),
    );
    const chaseFov =
      48.5 +
      (stunt?.zoom ?? 0) +
      19.5 * this.rush +
      3.4 * this.pull +
      p.thrust * 10 +
      burst * 8 +
      max(0, 1 - camera.aspect) * 18;
    camera.fov +=
      (T.MathUtils.lerp(chaseFov, 40 + max(0, 1 - camera.aspect) * 40, slide) -
        camera.fov) *
      clamp(dt * 6);
    if (shot) camera.fov = T.MathUtils.lerp(chaseFov, shot.fov, shot.weight);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    this.land.sky.position.copy(camera.position);
    this.clouds.userData.sort(camera.position, dt);
    // The haze lies in the valley. Up on the deck the view opens out.
    this.scene.fog.density =
      this.haze *
      (1 - 0.74 * T.MathUtils.smoothstep(camera.position.y, 40, 150));
    if (p.lap === g.laps && !this.land.final) {
      this.land.final = true;
      this.land.panels[1].map.dispose();
      this.land.panels[1].map = this.land.panels[0].map;
    }
    this.sun.target.position.copy(pos).addScaledVector(f.f, 12);
    // Snap in light space so static edges stay on the same shadow texels.
    const texel = 64 / this.sun.shadow.mapSize.x;
    for (const axis of this.shadowAxes) {
      const d = this.sun.target.position.dot(axis);
      this.sun.target.position.addScaledVector(
        axis,
        Math.round(d / texel) * texel - d,
      );
    }
    this.sun.position
      .copy(this.sun.target.position)
      .addScaledVector(this.sunVector, 85);
    for (const patch of this.land.hills.children) {
      const lod = patch.userData.lod;
      if (!lod) continue;
      const threshold =
        (tablet ? 142 : 235) + (patch.geometry === lod.near ? 35 : 0);
      patch.geometry =
        lod.near.boundingBox.distanceToPoint(camera.position) < threshold
          ? lod.near
          : lod.far;
    }
    const station = track.groundAt(p.s);
    const lap = track.ground.length;
    for (const chunk of this.land.chunks) {
      const { group, first, span = 0 } = chunk;
      // Metres along the road, or the distance on the plan from the deck.
      let d;
      if (station === null) {
        const middle = track.ground.at(first + 42 + span / 2).p;
        d = Math.hypot(
          middle.x - camera.position.x,
          middle.z - camera.position.z,
        );
        d = look ? -d - 42 : d - 42;
      } else d = wrap(first - station + lap / 2, lap) - lap / 2;
      const rangeLimit = this.profile?.reach ?? 324;
      const compact = tablet || this.leanGraphics;
      group.visible =
        station === null
          ? abs(d + 42) - span < (compact ? 470 : 940)
          : compact
            ? look
              ? d > -rangeLimit - 53 - span && d < 75
              : d > -111 - span && d < rangeLimit
            : look
              ? d > -520 - span && d < 90
              : d > -156 - span && d < 490;
      if (
        track.stunt?.span &&
        (track.ground.at(first).deck || track.ground.at(first + 83).deck) &&
        abs(d) < 510
      )
        group.visible = true;
      if (group.visible)
        for (const child of group.children)
          if (
            child.name === "loose-gravel" ||
            child.name === "fern" ||
            child.name === "grass"
          ) {
            const offset =
              (look ? -1 : 1) * (d + (child.userData.center ?? 42));
            child.visible =
              offset > -52 &&
              offset <
                (this.leanGraphics ? 35 : child.name === "fern" ? 69 : 92);
          } else if (
            child.name === "outcrop" ||
            child.name.startsWith("site-")
          ) {
            const lod = child.userData.lod;
            const range = Math.abs(d + (child.userData.center ?? 42));
            if (lod) {
              const cliff =
                child.name === "outcrop" || child.name === "site-headland0";
              // A tablet used to show the distant silhouette even next
              // to the car. Limit the detailed rock pass to the adjacent
              // section and don't thrash between levels near the threshold.
              let near = tablet
                ? !this.leanGraphics &&
                  !!lod.near.attributes.rockReturn &&
                  range <
                    (child.name === "outcrop" ? 38 : 58) +
                      (child.geometry === lod.near ? 9 : 0)
                : range <
                  (shadows ? (cliff ? (track.id === 2 ? 226 : 158) : 99) : 82);
              if (near && child.userData.rockBounds) {
                // Storm Ridge stands its tallest slabs far beyond the bridge.
                const crag = track.id === 2 ? 186 : 112;
                const limit = tablet
                  ? child.geometry === lod.near
                    ? 25
                    : 19
                  : child.geometry === lod.near
                    ? crag + 14
                    : crag;
                near = false;
                for (const box of child.userData.rockBounds) {
                  if (box.distanceToPoint(this.cam.position) < limit) {
                    near = true;
                    break;
                  }
                }
              }
              setSceneryDetail(
                child,
                near,
                shadows,
                range < (child.geometry === lod.dense ? 70 : 62) &&
                  !this.leanGraphics,
              );
              child.visible = this.leanGraphics
                ? range < rangeLimit - 22
                : cliff || range < (tablet ? 172 : 313);
            } else child.castShadow = range < 137;
          } else if (child.name === "strata" && child.userData.lod) {
            const { near, far } = child.userData.lod;
            const limit = child.geometry === near ? 102 : 86;
            child.geometry =
              near.boundingBox.distanceToPoint(camera.position) < limit
                ? near
                : far;
          } else if (child.name === "bank-cover") {
            child.visible = Math.abs(d + 42) < (this.leanGraphics ? 108 : 198);
          } else if (child.name === "evergreen" || child.name === "timber") {
            const range = d + child.userData.center;
            const ahead = look ? -range : range;
            child.visible =
              ahead > -84 &&
              ahead < (tablet ? (this.leanGraphics ? 95 : 158) : 302);
            const lod = child.userData.lod;
            if (lod) {
              const near = tablet
                ? child.name === "evergreen" &&
                  !this.leanGraphics &&
                  Math.abs(range) < 50
                : Math.abs(range) < (shadows ? 78 : 64);
              if (child.name === "timber" || lod.shadow)
                setSceneryDetail(child, near, shadows);
              else {
                child.geometry = near ? lod.near : lod.far;
                child.castShadow = near;
              }
            }
          }
    }
    for (const bit of this.bits) {
      bit.age += dt;
      bit.v.y -= dt * 17;
      bit.v.multiplyScalar(Math.exp(-0.47 * dt));
      bit.part.position.addScaledVector(bit.v, dt);
      const frame = track.at(bit.s);
      bit.s += bit.v.dot(frame.f) * dt;
      const dist = bit.part.position
        .clone()
        .sub(track.point(bit.s))
        .dot(frame.u);
      if (dist < 0.24 && bit.v.dot(frame.u) < 0) {
        bit.v.addScaledVector(frame.u, -bit.v.dot(frame.u) * 1.38);
        bit.part.position.addScaledVector(frame.u, 0.24 - dist);
        bit.spin.multiplyScalar(0.73);
      }
      bit.part.rotateX(bit.spin.x * dt);
      bit.part.rotateY(bit.spin.y * dt);
      bit.part.rotateZ(bit.spin.z * dt);
      if (bit.age > 3.1) this.scene.remove(bit.part);
    }
    this.bits = this.bits.filter((b) => b.age <= 3.1);
    this.ordnance.render(dt, this.models, camera.position);
    this.wake.draw(dt);
    if (this.carShadow) {
      const sunlit = !shadows && !p.dead && !p.ghost && !f.cave;
      this.carShadow.update(
        this.gl,
        this.sunVector,
        sunlit
          ? clamp(this.sun.intensity / 2.9) * clamp(f.u.dot(this.sunVector) * 6)
          : 0,
        p,
      );
    }
    const frequency = tablet ? this.profile.probe : shadows ? 36 : 0;
    const allowance = adaptive
      ? this.faceBudget(frequency, dt, performance.now() - frameStart)
      : frequency;
    const captured =
      dt > 0 &&
      this.reflection.capture(
        g.pos(p, 1.37),
        allowance < 0 ? frequency : allowance,
        dt,
        camera,
        allowance < 0,
      );
    this.models[0].userData.showWheelFaces?.(camera, p.dead);
    if (!captured) this.land.cull(camera, shadows, false);
    // The cube pass has already updated every world matrix in this pose.
    // Culling restores only geometry and draw ranges, never transforms.
    const updateWorld = this.scene.matrixWorldAutoUpdate;
    if (captured) this.scene.matrixWorldAutoUpdate = false;
    try {
      this.post(
        this.scene,
        camera,
        (this.rush * 1.48 + p.thrust * 0.52 + burst * 0.91) *
          (1 - slide * 0.84),
        p.damage * 3.1 * p.hitForce,
        this.gl.shadowMap.enabled,
        this.sunVector,
        track.id,
        shake ? this.shock : null,
        dt,
        this.sun,
        g.t,
        this.skylight,
        this.reflection,
        this.leanGraphics,
        shot,
        this.models[0],
        this.land.clock.rainfall,
        this.models,
        this.traffic.fleet,
        this.reducedMotion,
      );
    } finally {
      this.scene.matrixWorldAutoUpdate = updateWorld;
    }
    if (this.shock) this.shock.age += dt;
    this.effects(dt, look);
  }
  // Window coordinates from 0 to 1, as used by the sight.
  screen(point) {
    const v = point.clone().project(this.cam);
    return [(v.x + 1) * 0.5, (1 - v.y) * 0.5, v.z];
  }
  project(point) {
    const v = point.clone().project(this.cam);
    return [
      (v.x + 1) * 0.5 * this.overlay.width,
      (1 - v.y) * 0.5 * this.overlay.height,
      v.z,
    ];
  }
  effects(dt, look) {
    this.effectsTime += dt;
    const c = this.ctx,
      w = this.overlay.width,
      h = this.overlay.height,
      g = this.race,
      p = g.player;
    const focal = (h * 0.5) / Math.tan((this.cam.fov * Math.PI) / 360);
    if (this.transparentCanvas) {
      // Replace the previous frame in one operation on affected WebKit ports.
      c.globalCompositeOperation = "copy";
      c.drawImage(this.gl.domElement, 0, 0);
      c.globalCompositeOperation = "source-over";
    } else c.clearRect(0, 0, w, h);
    const glow = (x, y, size, col, opacity) => {
      if (size < 0.5 || opacity < 0.002) return;
      let sprite = this.glows.get(col);
      if (!sprite) {
        sprite = glowSprite(col);
        this.glows.set(col, sprite);
      }
      c.globalAlpha = opacity;
      c.drawImage(sprite, x - size, y - size, 2 * size, 2 * size);
      c.globalAlpha = 1;
    };
    if (this.muzzleLight) {
      const light = this.muzzleLight;
      light.age += dt;
      const [x, y, z] = this.project(g.muzzle(p, light.side));
      if (z > 0 && z < 1) {
        const color =
          { laser: "#53cbff", rail: "#bf63ff", pulse: "#62ffd6" }[light.kind] ||
          "#ff9627";
        const power = Math.exp(-light.age * 26) * light.power;
        c.save();
        c.globalCompositeOperation = "lighter";
        glow(x, y, h * 0.22, color, power * 0.33);
        c.translate(x, y);
        c.scale(1, 0.077);
        glow(0, 0, h * 0.31, color, power * 0.49);
        c.restore();
      }
      if (light.age > 0.18) this.muzzleLight = null;
    }
    for (const car of g.cars) {
      const obj = this.models[car.id];
      if (!obj.visible || car.dead || obj.userData.fade > 0.28) continue;
      const point = obj.position;
      const dist = point.distanceTo(this.cam.position);
      if (dist > 95 || (car.id && abs(g.gap(p, car)) > 95)) continue;
      const scale = focal / dist;
      const [x, y, z] = this.project(g.pos(car, car.height + 0.44));
      if (z > 1 || z < 0) continue;
      if (
        !p.finish &&
        !car.finish &&
        car.id &&
        dist > 10 &&
        dist < 47 &&
        g.t > -0.85 &&
        abs(car.x - p.x) < 9
      ) {
        c.save();
        const size = clamp(scale * 0.42, (10 * h) / 720, (15 * h) / 720);
        c.drawImage(
          this.labels[car.id][car.ghost ? 1 : 0],
          x - 6 * size,
          y - 1.375 * size,
          12 * size,
          2 * size,
        );
        c.fillStyle = "#11191ad1";
        c.fillRect(x - 1.48 * size, y + 4, 2.96 * size, 3);
        c.fillStyle = "#ff471b";
        c.fillRect(
          x - 1.48 * size,
          y + 4,
          2.96 * size * min(1, (car.hp + (obj.userData.lost || 0)) / car.maxHP),
          4,
        );
        c.fillStyle = car.hp > car.maxHP * 0.28 ? "#ffad4a" : "#ff391f";
        c.fillRect(
          x - 1.48 * size,
          y + 4,
          (2.96 * size * car.hp) / car.maxHP,
          3,
        );
        c.restore();
      }
      if (car.damage > 0.085 && car.hitForce > 0.15 && obj.userData.lost > 0) {
        const k = (car.damage - 0.085) / 0.195;
        const [ax, ay] = this.project(
          obj.userData.lastHit
            ? obj.userData.shell.localToWorld(obj.userData.lastHit.clone())
            : g.pos(car, car.height * 0.55),
        );
        c.save();
        c.globalCompositeOperation = "lighter";
        glow(
          ax,
          ay,
          scale * (0.14 + car.hitForce * 0.46),
          car.jam ? "#6ec4ff" : "#ff7425",
          k * 0.17,
        );
        c.restore();
      }
    }
    for (const fx of this.fx) {
      fx.age += dt;
      const a = clamp(fx.age / fx.duration);
      fx.pos.addScaledVector(fx.v, dt);
      const [x, y, z] = this.project(fx.pos);
      if (z > 1 || z < 0) continue;
      const scale = focal / max(2, this.cam.position.distanceTo(fx.pos));
      const size = fx.size * scale;
      {
        glow(
          x,
          y,
          size * (a + 0.18),
          fx.kind === "dust"
            ? "#cc8c4e"
            : fx.kind === "tire" || fx.kind === "rocket"
              ? "#ddd8cd"
              : "#2a2526",
          (0.49 - 0.46 * a) *
            (fx.kind === "smoke" ? 1 : fx.kind === "tire" ? 0.28 : 0.54),
        );
      }
      c.globalAlpha = 1;
    }
    this.fx = this.fx.filter((f) => f.age < f.duration);
    if (
      !this.reducedMotion &&
      !p.dead &&
      !p.finish &&
      (p.thrust > 0.04 || p.v > 56)
    ) {
      // Streaks originate outside the driving line. Fade at both ends of
      // their travel so a new streak never flashes across a corner marker.
      const power = p.thrust;
      const cx = 0.5 + (look ? 0 : this.corner * 0.046);
      c.save();
      c.globalCompositeOperation = "lighter";
      c.lineWidth = max(1, h * 0.00125);
      c.strokeStyle = power > 0.1 ? "#85dfff" : "#fff3ce";
      for (let i = 0; i < 40; i++) {
        const angle = i * 2.39996;
        const dx = cos(angle),
          dy = sin(angle);
        const t =
          (i * 0.61803 + this.effectsTime * (1.42 + 0.13 * (i % 5))) % 1;
        const r = (0.33 + t * 0.22) / max(abs(dx), abs(dy));
        const tip = r + (0.026 + 0.092 * power) * (0.66 + 0.15 * (i % 4));
        c.globalAlpha =
          sin(t * Math.PI) *
          (0.043 * clamp((p.v - 56) / 22) +
            0.17 * power +
            0.16 * power * this.ignition);
        c.beginPath();
        c.moveTo(w * (cx + dx * r), h * (0.45 + dy * r));
        c.lineTo(w * (cx + dx * tip), h * (0.45 + dy * tip));
        c.stroke();
      }
      c.restore();
    }
  }
}

import type { Point } from "../../lib/demo-building";
import { FACE_STRIDE, FLOW_STRIDE, LINE_STRIDE, type Group, type Model } from "./bim-home-geometry";

export type Camera = {
  /** Azimutul privitorului, din est spre nord. */
  yaw: number;
  pitch: number;
  zoom: number;
  focus: Point;
  /** Planul de secțiune x = cut, în m. */
  cut: number;
};
export type View = ReturnType<typeof createView>;
export type Scene = {
  view: View;
  cut: number;
  progress: number;
  alpha: (group: Group) => number;
  selected: number | undefined;
  /** Secunde; undefined când circulația este oprită. */
  time: number | undefined;
};

export const CUT_OFF = 18.4;
const MARGIN = 1.35;
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Proiecție ortogonală; la zoom 1 clădirea încape în cadru din vederea de pornire. */
export function createView(cam: Camera, home: Camera, width: number, height: number) {
  const basis = ({ yaw, pitch }: Camera) => {
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    return {
      right: [-sy, cy, 0] as Point,
      up: [-sp * cy, -sp * sy, cp] as Point,
      toward: [cp * cy, cp * sy, sp] as Point,
    };
  };
  const reference = basis(home);
  const margin = width < 500 ? 0.3 : MARGIN;
  const size: Point = [18 + 2 * margin, 12 + 2 * margin, 3.5];
  const reach = (axis: Point) =>
    Math.abs(axis[0]) * size[0] + Math.abs(axis[1]) * size[1] + Math.abs(axis[2]) * size[2];
  const scale =
    cam.zoom * Math.min(width / reach(reference.right), (height - 30) / reach(reference.up)) * 0.98;
  const { right, up, toward } = basis(cam);
  const { focus } = cam;
  const relative = (p: Point): Point => [p[0] - focus[0], p[1] - focus[1], p[2] - focus[2]];
  /** Deplasarea în planul ecranului, în m. */
  const pan = (dx: number, dy: number): Point => {
    const [r, u] = [dx / scale, -dy / scale];
    return [right[0] * r + up[0] * u, right[1] * r + up[1] * u, right[2] * r + up[2] * u];
  };
  return {
    width,
    height,
    scale,
    right,
    up,
    toward,
    focus,
    pan,
    project: (p: Point): [number, number] => {
      const q = relative(p);
      return [width / 2 + dot(q, right) * scale, height / 2 - dot(q, up) * scale];
    },
    /** Punctul din planul focalizării aflat sub pixel. */
    origin: (x: number, y: number): Point => {
      const shift = pan(x - width / 2, y - height / 2);
      return [focus[0] + shift[0], focus[1] + shift[1], focus[2] + shift[2]];
    },
  };
}

const HEAD = `#version 300 es
precision highp float;
uniform vec3 uR,uU,uC,uF;
uniform vec2 uRes;
uniform float uScale,uCut,uProgress,uAlpha,uTime,uShift,uWidth;
uniform vec4 uAccent;`;
const VERTEX = `${HEAD}
vec4 place(vec3 p,float lift){vec3 q=p-uF;return vec4(vec2(dot(q,uR),dot(q,uU))*uScale*2./uRes,-(dot(q,uC)+lift)/40.,1.);}
vec3 rgb(float c){return floor(mod(vec3(c/65536.,c/256.,c),256.))/255.;}
vec2 across(vec4 a,vec4 b){vec2 d=(b.xy-a.xy)*uRes;d=length(d)>.001?normalize(d):vec2(1,0);return vec2(-d.y,d.x);}
`;
const FRAGMENT = `${HEAD}
out vec4 o;
bool hidden(float x,float birth){return x>uCut||birth>uProgress;}
`;
const SHADERS = {
  face: [
    `${VERTEX}
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 m;
out vec3 vN,vC;out vec2 vK;
void main(){vec3 q=p;q.x+=uShift;
if(m.z>0.)q+=n*max(0.,.8/uScale-m.z);
vN=n;vC=rgb(m.x);vK=vec2(uShift>0.?-1e3:q.x,m.y);gl_Position=place(q,0.);}`,
    `${FRAGMENT}
in vec3 vN,vC;in vec2 vK;
void main(){if(hidden(vK.x,vK.y))discard;
vec3 n=normalize(vN);
float key=max(0.,dot(n,normalize(uU*.8+uC*.62-uR*.42)));
float tint=max(vC.r,max(vC.g,vC.b))-min(vC.r,min(vC.g,vC.b));
float light=mix(mix(.86,.73,smoothstep(.06,.3,tint)),1.02,key);
vec3 c=vC*mix(vec3(.965,.985,1.0),vec3(1.01,1.,.99),key)*light;
c=mix(c,vec3(1),.55*smoothstep(uProgress-.012,uProgress,vK.y)*step(uProgress,.999));
c=mix(c,uAccent.rgb,uAccent.a);
o=vec4(c,1)*uAlpha;}`,
  ],
  line: [
    `${VERTEX}
layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec3 n1;
layout(location=3) in vec3 n2;layout(location=4) in vec4 m;
out vec3 vC;out vec3 vK;
void main(){float end=float(gl_VertexID/2),side=float(gl_VertexID%2)*2.-1.;
float fade=smoothstep(1.5,9.,m.w*uScale);
if(dot(n1,uC)*dot(n2,uC)>0.||fade<.03){gl_Position=vec4(2,2,2,1);return;}
vec3 s=vec3(uShift,0,0);float lift=1.3/uScale;
vec4 pa=place(a+s,lift),pb=place(b+s,lift);
vec4 q=mix(pa,pb,end);q.xy+=across(pa,pb)*side*uWidth/uRes;
vC=rgb(m.x);vK=vec3(uShift>0.?-1e3:mix(a.x,b.x,end),mix(m.y,m.z,end),fade);gl_Position=q;}`,
    `${FRAGMENT}
in vec3 vC;in vec3 vK;
void main(){if(hidden(vK.x-.002,vK.y))discard;
vec3 c=mix(mix(vec3(.09,.15,.13),vC,.38),uAccent.rgb,uAccent.a);
o=vec4(c,1)*uAlpha*vK.z*.85;}`,
  ],
  flow: [
    `${VERTEX}
layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec3 d;layout(location=3) in vec3 m;
out vec3 vC;out vec2 vP;out vec2 vK;flat out float vW,vF;
void main(){float end=float(gl_VertexID/2),side=float(gl_VertexID%2)*2.-1.;
float w=clamp(m.x*uScale,3.5,30.);
vec4 pa=place(a,m.y),pb=place(b,m.y),q=mix(pa,pb,end);
q.xy+=across(pa,pb)*side*w/uRes;
vC=rgb(d.z);vP=vec2(mix(d.x,d.y,end)*uScale/w,side);vW=w;vF=smoothstep(2.4,4.5,m.x*uScale);
vK=vec2(mix(a.x,b.x,end),m.z);gl_Position=q;}`,
    `${FRAGMENT}
in vec3 vC;in vec2 vP;in vec2 vK;flat in float vW,vF;
void main(){if(hidden(vK.x,vK.y))discard;
float s=fract((vP.x+abs(vP.y)*.55-uTime*22./vW)/3.6)*3.6;
float e=max(fwidth(vP.x),.02)*1.2;
float k=smoothstep(0.,e,s)*(1.-smoothstep(.62-e,.62+e,s))*(1.-smoothstep(.82,1.,abs(vP.y)));
if(k<.02)discard;
o=vec4(vC,1)*k*vF*uAlpha;}`,
  ],
} as const;
const UNIFORMS = [
  "uR",
  "uU",
  "uC",
  "uF",
  "uRes",
  "uScale",
  "uCut",
  "uProgress",
  "uAlpha",
  "uTime",
  "uShift",
  "uWidth",
  "uAccent",
] as const;
type Program = { program: WebGLProgram; at: Record<string, WebGLUniformLocation | null> };

const LAYOUT = {
  face: { stride: FACE_STRIDE, sizes: [3, 3, 3], step: 0 },
  line: { stride: LINE_STRIDE, sizes: [3, 3, 3, 3, 4], step: 1 },
  flow: { stride: FLOW_STRIDE, sizes: [3, 3, 3, 3], step: 1 },
} as const;
type Kind = keyof typeof LAYOUT;

/** Umplerile și contururile pieselor tăiate de planul de secțiune. */
export function sliceModel(model: Model, cut: number, progress: number) {
  const faces: number[] = [];
  const lines: number[] = [];
  const owners: number[] = [];
  const { faces: vertices, index } = model;
  const read = (i: number) => vertices[i] ?? 0;
  model.solids.forEach((solid, order) => {
    if (solid.x[0] >= cut || solid.x[1] <= cut) return;
    const edges: [number, number, number, number][] = [];
    for (let i = solid.faces[0]; i < solid.faces[1]; i += 3) {
      const crossing: [number, number][] = [];
      for (let k = 0; k < 3; k++) {
        const a = (index[i + k] ?? 0) * FACE_STRIDE;
        const b = (index[i + ((k + 1) % 3)] ?? 0) * FACE_STRIDE;
        const [xa, xb] = [read(a), read(b)];
        if (xa > cut === xb > cut || read(a + 7) > progress) continue;
        const t = (cut - xa) / (xb - xa);
        crossing.push([
          read(a + 1) + (read(b + 1) - read(a + 1)) * t,
          read(a + 2) + (read(b + 2) - read(a + 2)) * t,
        ]);
      }
      const [p, q] = crossing;
      if (p && q) edges.push([...p, ...q]);
    }
    if (!edges.length) return;
    // Piesele de mai târziu acoperă ce străbat, fără să pâlpâie.
    const x = cut + order * 1.5e-6;
    let [y0, y1, z0, z1] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const [ay, az, by, bz] of edges) {
      y0 = Math.min(y0, ay, by);
      y1 = Math.max(y1, ay, by);
      z0 = Math.min(z0, az, bz);
      z1 = Math.max(z1, az, bz);
      lines.push(x, ay, az, x, by, bz, 0, 0, 0, 0, 0, 0, 0x14231d, 0, 0, z1 - z0 + y1 - y0);
    }
    if (solid.shell < 0) return;
    const [cy, cz] = [(y0 + y1) / 2, (z0 + z1) / 2];
    const fill = (color: number, ky: number, kz: number, at: number) => {
      for (const [ay, az, by, bz] of edges) {
        for (const [y, z] of [
          [cy, cz],
          [ay, az],
          [by, bz],
        ] as const)
          faces.push(at, cy + (y - cy) * ky, cz + (z - cz) * kz, 0.4, 0, 0.9, color, 0, 0);
        owners.push(solid.element);
      }
    };
    fill(solid.color, 1, 1, x);
    const { shell } = solid;
    const [ky, kz] = [1 - (2 * shell) / (y1 - y0), 1 - (2 * shell) / (z1 - z0)];
    if (shell > 0 && ky > 0 && kz > 0) fill(0xf4f8f8, ky, kz, x + 4e-4);
  });
  return { faces: new Float32Array(faces), lines: new Float32Array(lines), owners };
}

export function createRenderer(canvas: HTMLCanvasElement, model: Model) {
  const gl = canvas.getContext("webgl2", { antialias: true, powerPreference: "low-power" });
  if (!gl) return null;

  const compile = ([vertex, fragment]: readonly [string, string]): Program => {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) continue;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost())
      throw new Error(`WebGL: ${gl.getProgramInfoLog(program)}`);
    const at = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(program, n)]));
    return { program, at };
  };
  const upload = (target: number, data: Float32Array | Uint32Array | null) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(target, buffer);
    if (data) gl.bufferData(target, data, gl.STATIC_DRAW);
    return buffer;
  };
  /** Un VAO pentru fiecare tip de primitivă; instanțele pornesc de la `start`. */
  const point = (kind: Kind, buffer: WebGLBuffer, start = 0) => {
    const { stride, sizes, step } = LAYOUT[kind];
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    let offset = start * stride;
    sizes.forEach((size, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride * 4, offset * 4);
      gl.vertexAttribDivisor(i, step);
      offset += size;
    });
  };
  const setup = () => {
    const arrays = { face: gl.createVertexArray(), other: gl.createVertexArray() };
    gl.bindVertexArray(arrays.face);
    point("face", upload(gl.ARRAY_BUFFER, model.faces));
    upload(gl.ELEMENT_ARRAY_BUFFER, model.index);
    gl.bindVertexArray(arrays.other);
    return {
      arrays,
      programs: {
        face: compile(SHADERS.face),
        line: compile(SHADERS.line),
        flow: compile(SHADERS.flow),
      },
      line: upload(gl.ARRAY_BUFFER, model.lines),
      flow: upload(gl.ARRAY_BUFFER, model.flows),
      sliceFace: upload(gl.ARRAY_BUFFER, null),
      sliceLine: upload(gl.ARRAY_BUFFER, null),
    };
  };
  let state = setup();
  let slice = { cut: CUT_OFF, progress: -1, ...sliceModel(model, CUT_OFF, 0) };

  function render({ view, cut, progress, alpha, selected, time }: Scene) {
    if (gl === null || gl.isContextLost()) return;
    const ratio = Math.min(2, devicePixelRatio || 1);
    const [width, height] = [Math.round(view.width * ratio), Math.round(view.height * ratio)];
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    gl.viewport(0, 0, width, height);
    gl.depthMask(true);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const cutting = cut < CUT_OFF - 0.05;
    let at: Program["at"] = {};
    const set = (name: string, value: number) => gl.uniform1f(at[name] ?? null, value);
    const vector = (name: string, value: Point) => gl.uniform3f(at[name] ?? null, ...value);
    const accent = (red: number, green: number, blue: number, amount: number) =>
      gl.uniform4f(at["uAccent"] ?? null, red, green, blue, amount);
    const activate = (kind: Kind) => {
      gl.useProgram(state.programs[kind].program);
      ({ at } = state.programs[kind]);
      vector("uR", view.right);
      vector("uU", view.up);
      vector("uC", view.toward);
      vector("uF", view.focus);
      gl.uniform2f(at["uRes"] ?? null, view.width, view.height);
      set("uScale", view.scale);
      set("uCut", cutting ? cut : 1e3);
      set("uProgress", progress);
      set("uTime", time ?? 0);
      set("uShift", 0);
      accent(0, 0, 0, 0);
      gl.bindVertexArray(kind === "face" ? state.arrays.face : state.arrays.other);
    };
    const drawFaces = ([start, end]: readonly [number, number]) => {
      if (end > start) gl.drawElements(gl.TRIANGLES, end - start, gl.UNSIGNED_INT, start * 4);
    };
    const drawStrips = (
      kind: "line" | "flow",
      buffer: WebGLBuffer,
      [start, end]: readonly [number, number],
    ) => {
      if (end <= start) return;
      point(kind, buffer, start);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, end - start);
    };
    /** Intervalele vizibile, fără elementul selectat; cele vecine și opace se unesc. */
    const ranges = (kind: "faces" | "lines" | "flows", solid: boolean) => {
      const out: { range: [number, number]; alpha: number }[] = [];
      const skip = kind !== "flows" && chosen ? chosen[kind] : undefined;
      for (const [group, entry] of model.groups) {
        const value = group === "frame" ? 0 : alpha(group);
        if (value < 0.02 || value > 0.985 !== solid) continue;
        const [start, end] = entry[kind];
        const parts: [number, number][] =
          skip && skip[0] >= start && skip[1] <= end
            ? [
                [start, skip[0]],
                [skip[1], end],
              ]
            : [[start, end]];
        for (const range of parts) {
          const last = out[out.length - 1];
          if (solid && last?.range[1] === range[0]) last.range[1] = range[1];
          else if (range[1] > range[0]) out.push({ range, alpha: value });
        }
      }
      return out;
    };
    const chosen = selected === undefined ? undefined : model.elements[selected];

    activate("face");
    set("uAlpha", 1);
    for (const { range } of ranges("faces", true)) drawFaces(range);
    if (chosen) {
      accent(1, 1, 1, 0.12);
      drawFaces(chosen.faces);
      accent(0, 0, 0, 0);
    }
    const frame = model.groups.get("frame");
    if (cutting) {
      if (frame) {
        set("uShift", cut);
        drawFaces(frame.faces);
      }
      if (slice.cut !== cut || slice.progress !== progress) {
        slice = { cut, progress, ...sliceModel(model, cut, progress) };
        gl.bindBuffer(gl.ARRAY_BUFFER, state.sliceFace);
        gl.bufferData(gl.ARRAY_BUFFER, slice.faces, gl.DYNAMIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER, state.sliceLine);
        gl.bufferData(gl.ARRAY_BUFFER, slice.lines, gl.DYNAMIC_DRAW);
      }
      if (slice.faces.length) {
        set("uShift", 1e-6);
        gl.bindVertexArray(state.arrays.other);
        point("face", state.sliceFace);
        gl.disable(gl.CULL_FACE);
        gl.drawArrays(gl.TRIANGLES, 0, slice.faces.length / FACE_STRIDE);
        gl.enable(gl.CULL_FACE);
      }
    }

    activate("line");
    gl.disable(gl.CULL_FACE);
    set("uAlpha", 1);
    set("uWidth", 1.1);
    for (const { range } of ranges("lines", true)) drawStrips("line", state.line, range);
    if (cutting) {
      if (frame) {
        set("uShift", cut);
        drawStrips("line", state.line, frame.lines);
      }
      set("uShift", 1e-6);
      set("uWidth", 1.7);
      drawStrips("line", state.sliceLine, [0, slice.lines.length / LINE_STRIDE]);
      set("uShift", 0);
    }
    if (chosen) {
      set("uWidth", 2.2);
      accent(0.04, 0.2, 0.16, 1);
      drawStrips("line", state.line, chosen.lines);
    }

    // Sistemele estompate: întâi adâncimea, apoi culoarea, ca să nu se adune fețele.
    const ghosts = ranges("faces", false);
    if (ghosts.length) {
      activate("face");
      gl.enable(gl.CULL_FACE);
      gl.colorMask(false, false, false, false);
      for (const { range } of ghosts) drawFaces(range);
      gl.colorMask(true, true, true, true);
      for (const ghost of ghosts) {
        set("uAlpha", ghost.alpha);
        drawFaces(ghost.range);
      }
      activate("line");
      gl.disable(gl.CULL_FACE);
      set("uWidth", 1.1);
      for (const ghost of ranges("lines", false)) {
        set("uAlpha", Math.min(1, ghost.alpha * 1.6));
        drawStrips("line", state.line, ghost.range);
      }
    }
    if (time === undefined) return;
    activate("flow");
    gl.depthMask(false);
    for (const solid of [true, false])
      for (const { range, alpha: value } of ranges("flows", solid)) {
        set("uAlpha", value * 0.95);
        drawStrips("flow", state.flow, range);
      }
  }

  return {
    render,
    /** După pierderea contextului, bufferele se încarcă din nou din aceleași date. */
    restore: () => {
      state = setup();
      slice.progress = -1;
    },
    release: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

type Hit = { element: number; point: Point; depth: number };
const SERVICES = new Set<Group>([
  "ahu",
  "doors",
  "supply",
  "return",
  "exhaust",
  "heating",
  "plumbing",
  "fire",
  "electric",
  "hangers",
]);

/** Elementul de sub cursor. Traseele subțiri se prind și la câțiva pixeli distanță. */
export function pick(model: Model, scene: Scene, x: number, y: number): Hit | null {
  const { view, cut, progress, alpha } = scene;
  const { toward: d } = view;
  const { faces, index } = model;
  const cutting = cut < CUT_OFF - 0.05;
  const read = (i: number) => faces[i] ?? 0;
  const cast = (px: number, py: number, services: boolean): Hit | null => {
    const o = view.origin(px, py);
    let best = -Infinity;
    let found = -1;
    const triangle = (a: number, b: number, c: number, data: ArrayLike<number>) => {
      const at = (i: number) => data[i] ?? 0;
      const [ax, ay, az] = [at(a), at(a + 1), at(a + 2)];
      const [ux, uy, uz] = [at(b) - ax, at(b + 1) - ay, at(b + 2) - az];
      const [vx, vy, vz] = [at(c) - ax, at(c + 1) - ay, at(c + 2) - az];
      const [px, py, pz] = [d[1] * vz - d[2] * vy, d[2] * vx - d[0] * vz, d[0] * vy - d[1] * vx];
      const det = ux * px + uy * py + uz * pz;
      if (Math.abs(det) < 1e-12) return -Infinity;
      const [tx, ty, tz] = [o[0] - ax, o[1] - ay, o[2] - az];
      const u = (tx * px + ty * py + tz * pz) / det;
      const [qx, qy, qz] = [ty * uz - tz * uy, tz * ux - tx * uz, tx * uy - ty * ux];
      const v = (d[0] * qx + d[1] * qy + d[2] * qz) / det;
      if (u < 0 || v < 0 || u + v > 1) return -Infinity;
      return (vx * qx + vy * qy + vz * qz) / det;
    };
    if (cutting) {
      const slice = sliceModel(model, cut, progress);
      slice.owners.forEach((owner, i) => {
        const element = model.elements[owner];
        const base = i * 3 * FACE_STRIDE;
        const t = triangle(base, base + FACE_STRIDE, base + 2 * FACE_STRIDE, slice.faces);
        if (!element || t < best || (services && !SERVICES.has(element.group))) return;
        [best, found] = [t, owner];
      });
    }
    model.elements.forEach(({ item, group, min, max, faces: [start, end] }, i) => {
      if (item.kind === "plain" || SERVICES.has(group) !== services) return;
      if (alpha(group) < 0.2) return;
      let [near, far] = [-Infinity, Infinity];
      for (const axis of [0, 1, 2] as const) {
        const [a, b] = [(min[axis] - o[axis]) / d[axis], (max[axis] - o[axis]) / d[axis]];
        if (Number.isNaN(a) || Number.isNaN(b)) continue;
        near = Math.max(near, Math.min(a, b));
        far = Math.min(far, Math.max(a, b));
      }
      if (near > far || far < best) return;
      for (let k = start; k < end; k += 3) {
        const [a, b, c] = [0, 1, 2].map((n) => (index[k + n] ?? 0) * FACE_STRIDE) as [
          number,
          number,
          number,
        ];
        const t = triangle(a, b, c, faces);
        if (t <= best || read(a + 7) > progress) continue;
        if (cutting && o[0] + d[0] * t > cut) continue;
        [best, found] = [t, i];
      }
    });
    if (found < 0) return null;
    const point: Point = [o[0] + d[0] * best, o[1] + d[1] * best, o[2] + d[2] * best];
    return { element: found, point, depth: best };
  };
  const built = cast(x, y, false);
  const group = built && model.elements[built.element]?.group;
  const cover = built && (group === "walls" || group === "columns") ? built.depth : -Infinity;
  for (let k = 0; k <= 8; k++) {
    const [radius, angle] = [k ? 5 : 0, (k * Math.PI) / 4];
    const hit = cast(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, true);
    if (hit && hit.depth > cover) return hit;
  }
  return built;
}

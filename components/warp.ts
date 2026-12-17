// The point where the light strands meet, measured from the top-left after mirroring.
export const focus = { x: 0.465, y: 0.46 };
export const warpStrength = 0.65; // 0 = flat parallax, 1 = full curvature
export const steering = 0.155;

const vertex = `
  attribute vec2 vertex;
  varying vec2 screen;
  void main() {
    screen = 0.5 + vertex * vec2(0.5, -0.5);
    gl_Position = vec4(vertex, 0.0, 1.0);
  }
`;

const fragment = `
  precision highp float;
  varying vec2 screen;
  uniform sampler2D pink, violet;
  uniform vec2 center, size;
  uniform vec3 camera, cursor;
  uniform float strength, steering;

  float cellNoise(vec2 p) {
    vec3 v = fract(vec3(p.xyx) * 0.1031);
    v += dot(v, v.yzx + 33.33);
    return fract((v.x + v.y) * v.z);
  }

  void main() {
    // Bend both photos around the same moving vanishing point.
    vec2 offset = screen - 0.5;
    vec2 glide = offset * (0.82 - 0.035 * dot(offset, camera.xy)) + 0.065 * camera.xy;
    vec2 ray = screen - center - steering * camera.xy;
    float r2 = dot(ray * vec2(1.25, 1.0), ray);
    float speed = camera.z;
    float lens = (0.95 - 0.1 * speed) * inversesqrt(1.0 + (2.8 + 1.8 * speed) * r2);
    float aspect = (size.x / size.y) / (16.0 / 9.0);
    vec2 cover = vec2(-min(1.0, aspect), min(1.0, 1.0 / aspect));
    vec2 curved = center - 0.5 + ray * lens;
    vec2 uv = 0.5 + mix(glide, curved, strength) * cover;
    vec3 light = texture2D(pink, uv).rgb;
    vec3 dark = texture2D(violet, uv).rgb;
    float fringe = clamp(1.5 * r2, 0.0, 1.0) * strength * speed * 0.58;
    vec3 color = mix(light, dark, fringe);
    color *= 1.0 - 0.12 * smoothstep(0.2, 0.62, length(offset));

    // Keep the cursor dots in screen pixels, independent of the zoom.
    vec2 pixel = screen * size;
    float distanceToCursor = length(pixel - cursor.xy);
    if (cursor.z > 0.0 && distanceToCursor < 40.0) {
      vec2 cell = floor(pixel / 5.0);
      vec2 jitter = vec2(cellNoise(cell + 3.0), cellNoise(cell + 7.0)) - 0.5;
      float d = length(mod(pixel, 5.0) - 2.5 - jitter * 3.0);
      float mask = (1.0 - smoothstep(0.5, 2.0, d)) * (1.0 - smoothstep(0.0, 40.0, distanceToCursor));
      color += (dark + vec3(0.6, 0.55, 0.67) * cellNoise(cell)) * mask * cursor.z;
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function createWarp(canvas: HTMLCanvasElement, images: HTMLImageElement[]) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl || images.some(image => image.width > gl.getParameter(gl.MAX_TEXTURE_SIZE))) return;

  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const textures: WebGLTexture[] = [];
  const dispose = () => {
    textures.forEach(texture => gl.deleteTexture(texture));
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };

  try {
    const attach = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("Shader unavailable");
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    };
    attach(gl.VERTEX_SHADER, vertex);
    attach(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "");
    gl.useProgram(program);

    // A single triangle covers the viewport.
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "vertex");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    images.forEach((image, index) => {
      const texture = gl.createTexture();
      textures.push(texture);
      gl.activeTexture(gl.TEXTURE0 + index);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform1i(uniform(index ? "violet" : "pink"), index);
    });
    if (gl.getError() !== gl.NO_ERROR) throw new Error("Background textures unavailable");
    gl.uniform2f(uniform("center"), focus.x, focus.y);
    gl.uniform1f(uniform("strength"), warpStrength);
    gl.uniform1f(uniform("steering"), steering);
    const camera = uniform("camera");
    const cursor = uniform("cursor");
    const size = uniform("size");

    return {
      resize(width: number, height: number) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(size, width, height);
      },
      draw(x: number, y: number, speed: number, headX: number, headY: number, fade: number) {
        gl.uniform3f(camera, x, y, speed);
        gl.uniform3f(cursor, headX, headY, fade);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      dispose,
    };
  } catch (error) {
    dispose();
    console.warn("Using the static background", error);
  }
}

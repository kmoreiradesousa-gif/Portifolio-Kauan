// Personagem da KN: o bico da logo em metal líquido (WebGL) com olhos em SVG.
// Sem WebGL, a imagem estática continua aparecendo.
// Metal líquido em WebGL a partir de um mapa de relevo (nsrc) e um recorte (asrc).
function knMetal(cv, nsrc, asrc, m, ready) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: false });
  let draw = null;
  const vs = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 u;uniform sampler2D N,A,L;uniform float t,r;uniform vec2 x;uniform vec2 k;
  void main(){float al=(texture2D(A,u).a+texture2D(A,u+vec2(x.x,0.)).a+texture2D(A,u-vec2(x.x,0.)).a+texture2D(A,u+vec2(0.,x.y)).a+texture2D(A,u-vec2(0.,x.y)).a)*.2;al=smoothstep(.12,.88,al);if(al<.01){gl_FragColor=vec4(0.);return;}
  vec2 n=texture2D(N,u).xy*2.-1.;vec2 q=(u-.5)*.62*vec2(r,1.);
  vec2 e=vec2(n.x*1.05+q.x*.95+sin(t*.7)*.25+k.x*.35,n.y*1.15+q.y*.95+cos(t*.55)*.22+k.y*.3);
  float e0=e.x;e.x+=.22*sin(e.y*3.1+t*1.1);e.y+=.22*cos(e0*2.7-t*.9);
  float v=e.y*.62+.34*sin(e.x*2.2+t*.8)+.22*sin(e.x*1.3-e.y*2.6+t*.6)+t*.05;
  float r2=dot(n,n),d=.009+.011*sqrt(r2);
  vec3 c=vec3(texture2D(L,vec2(v-d,.5)).r,texture2D(L,vec2(v,.5)).g,texture2D(L,vec2(v+d,.5)).b);
  float s=1.-.38*smoothstep(.45,.95,r2);
  float h=(n.x*-.45+n.y*-.7+.33)/sqrt(r2+.3025)/1.0259;h=h>0.?pow(h,14.)*.16:0.;
  gl_FragColor=vec4(min(c*s+h*vec3(.75,.6,1.),1.)*al,al);}`;
  function lut() {
    const st = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mix = (a, b, x) => a + (b - a) * x;
    const n = 1024, d = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      const w = i / n;
      let a = mix(.99, .5, st(0, .44, w)); a = mix(a, .03, st(.44, .475, w)); a = mix(a, 1, st(.505, .54, w));
      a = mix(a, .07, st(.585, .62, w)); a = mix(a, .42, st(.64, .88, w)); a = mix(a, .99, st(.88, .99, w));
      d.set([255 * mix(.055, .985, a ** 1.15), 255 * mix(.015, .965, a ** 1.95), 255 * mix(.15, 1, a ** .5), 255], i * 4);
    }
    return d;
  }
  if (gl) {
    const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
    Promise.all([load(nsrc), load(asrc)]).then(([n, a]) => {
      const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; };
      const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
      gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); const loc = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      const tex = (i, name, up, wrap) => {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); up();
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(p, name), i);
      };
      const img = i => () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i);
      tex(0, 'N', img(n), gl.CLAMP_TO_EDGE); tex(1, 'A', img(a), gl.CLAMP_TO_EDGE);
      tex(2, 'L', () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1024, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, lut()), gl.REPEAT);
      const ut = gl.getUniformLocation(p, 't'), uk = gl.getUniformLocation(p, 'k'), ux = gl.getUniformLocation(p, 'x'), ur = gl.getUniformLocation(p, 'r');
      draw = t => {
        const k = Math.min([3, 1.5, 1.2][knMetal.lite], Math.max(devicePixelRatio || 1, 1.5), 1100 / (cv.clientWidth || 1)), w = Math.round(cv.clientWidth * k) || 1, h = Math.round(cv.clientHeight * k) || 1;
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
        gl.uniform2f(ux, .8 / w, .8 / h); gl.uniform1f(ur, w / h);
        gl.uniform1f(ut, t); gl.uniform2f(uk, m.x, m.y); gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      draw(2); ready(true);
      cv.addEventListener('webglcontextlost', () => { draw = null; ready(false); });
    }).catch(() => {});
  }
  let n = 0;
  return { draw: t => { if (draw && n++ % (knMetal.lite + 1) === 0) draw(t); } };
}

// 0 = normal; 1 e 2 = computador mais fraco: o metal é redesenhado menos vezes, sem perder nitidez
knMetal.lite = 0;

function knMascot(el) {
  el.innerHTML = '<img src="i/mascote.webp" alt="" class="m-img"><canvas></canvas><svg viewBox="-320 -320 640 640" aria-hidden="true"><g class="m-face"><g class="m-eye" data-x="-74"><ellipse rx="42" ry="55" fill="#fff"/><ellipse class="m-pup" rx="29" ry="41" fill="#0d0618"/><circle class="m-pup" cx="-9" cy="-16" r="10" fill="#fff"/></g><g class="m-eye" data-x="74"><ellipse rx="42" ry="55" fill="#fff"/><ellipse class="m-pup" rx="29" ry="41" fill="#0d0618"/><circle class="m-pup" cx="-9" cy="-16" r="10" fill="#fff"/></g><g class="m-joy" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"><path d="M-110-30Q-74-82-38-30M38-30Q74-82 110-30"/></g><ellipse class="m-mouth" cy="66" rx="21" ry="20" fill="#0d0618" stroke="#fff" stroke-width="7"/></g></svg>';
  const cv = el.querySelector('canvas'), face = el.querySelector('.m-face'), eyes = [...el.querySelectorAll('.m-eye')],
    pups = [...el.querySelectorAll('.m-pup')], mouth = el.querySelector('.m-mouth'), joy = el.querySelector('.m-joy');
  const m = { tx: 0, ty: 0, x: 0, y: 0, joy: 0, seen: false };
  const metal = knMetal(cv, 'i/mas_n.png', 'i/mas_a.png', m, ok => el.classList.toggle('live', ok));
  m.frame = t => {
    m.x += (m.tx - m.x) * .12; m.y += (m.ty - m.y) * .12;
    metal.draw(t);
    const b = (t * .37) % 1, bl = b > .955 ? Math.max(.08, Math.abs((b - .9775) / .0225)) : 1, happy = t < m.joy;
    joy.style.display = happy ? '' : 'none';
    eyes.forEach(e => { e.style.display = happy ? 'none' : ''; e.setAttribute('transform', `translate(${+e.dataset.x + m.x * 44},${-46 + m.y * 34}) scale(1,${bl})`); });
    pups.forEach(e => e.setAttribute('transform', `translate(${m.x * 8},${m.y * 8})`));
    mouth.setAttribute('transform', `translate(${m.x * 50},${m.y * 30})`);
    mouth.setAttribute('ry', happy ? 30 : 17 + 4 * Math.sin(t * 1.7));
  };
  m.frame(2);
  return m;
}

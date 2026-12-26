/* Dirgel ink glass: liquid glass, metaballs and aurora in one material.
 *
 *   <canvas data-sky></canvas>
 *   <canvas class="ink-panels" data-panels hidden></canvas>
 *   <div class="glass-panel is-in" style="--p: #22a95a">…</div>
 *
 * A panel appears once it has the class `is-in`. `--p` gives it its own light.
 * A section with the class `light` turns the glass to dark-on-silver.
 */
(() => {
const MARBLE = 'data:image/webp;base64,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';

// ---------- the sky behind the page ----------
const { sky, drop, mountSky } = (() => {
  // The sky behind the whole site. Slow curtains of silver light on dark ink, always
  // there but quiet, and silver drops that spread wherever something happens.
  // Drawn at reduced resolution; about 30 frames a second when idle, full rate
  // while a drop spreads or the page scrolls, nothing at all when it cannot be seen.

  const DROPS = 5;
  const LIFE = 9;
  const SCALE = 0.42;

  const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAGMENT = `precision highp float;
  uniform vec2 res,pos[${DROPS}];
  uniform float age[${DROPS}],seed[${DROPS}],size[${DROPS}],k,time,scroll;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.1;a*=.5;}return v;}
  float fb2(vec2 p){return n(p)*.62+n(p*2.1+9.3)*.38;}
  // Folded curtains of silver light, hanging at two depths.
  vec3 depth(vec2 p,float scroll,float time){
    vec2 b=(p+vec2(0.,scroll*.22))/430.;
    vec2 w=vec2(fb2(b+vec2(time*.012,3.1)),fb2(b+vec2(7.7,-time*.014)))-.5;
    float deep=fb2(b*.8+w*1.6);
    return mix(vec3(.034,.050,.092),vec3(.080,.112,.190),smoothstep(.22,.82,deep));
  }
  vec3 curtains(vec2 p,float scroll,float time,float span){
    vec3 c=vec3(0.);
    for(int i=0;i<2;i++){
      float f=float(i),t=time*(.05+f*.03);
      float x=p.x/(560.-f*170.)+f*4.7;
      float fold=x+n(vec2(x*1.4+t,f*7.+scroll*.0004))*1.5+t*.5;
      float hem=span*(.46+f*.26)+(n(vec2(fold*1.3,t*.6+f*13.))-.5)*span*.55-scroll*(.05+f*.05)*.4;
      hem=mod(hem,span*1.5);
      float y=hem-p.y;
      float ray=(.3+.7*n(vec2(fold*16.,t*1.5)))*(.3+.7*n(vec2(fold*3.1,t)));
      float l=smoothstep(-34.,12.,y)*exp(-max(y,0.)/(span*.24))*ray;
      c+=mix(vec3(.30,.38,.56),vec3(.44,.52,.66),exp(-max(y,0.)/60.))*l*(.62-f*.2);
    }
    return c;
  }
  void main(){
    vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/k;

    // Depth: broad shadows far below, moving less than the page does.
    vec3 c=depth(p,scroll,time);

    c=c*.82+curtains(p,scroll,time,res.y/k);

    for(int i=0;i<${DROPS};i++){
      float a=age[i];
      if(a>${LIFE}.)continue;
      float s=seed[i],r=.12+1.25*(1.-exp(-a*.55));
      vec2 d=(p-pos[i])/size[i]-vec2(0.,a*.06);
      if(dot(d,d)>(r+1.2)*(r+1.2))continue;
      vec2 u=vec2(fb(d*1.6+s+vec2(0.,-a*.18)),fb(d*1.6+s+5.2+vec2(a*.14,0.)))-.47;
      vec2 u2=vec2(fb(d*3.+u*3.+s),fb(d*3.+u*3.+s+9.1))-.47;
      vec2 q=d+(u*1.5+u2*.7)*min(.25+a*.4,1.);
      float t=fb(q*3.4+u2*2.+s);
      float m=(1.-smoothstep(r*.15,r,length(q)))*smoothstep(.28,.72,t)*exp(-a*.34)*smoothstep(0.,.15,a);
      c=mix(c,mix(vec3(.373,.435,.58),vec3(.902,.914,.937),smoothstep(.4,.75,t)),clamp(m*1.25,0.,.7));
    }
    gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/120.,1.);
  }`;

  /** Lets a drop go at a point in the window. `size` is its reach in pixels. */
  let drop                                                            = () => {};

  /** Called right after each drawing, while the picture can still be copied. The glass panels bend it. */
  const sky                                                                  = {};

  function mountSky(canvas                   ) {
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) return;

    const compile = (type        , source        ) => {
      const shader = gl.createShader(type) ;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram() ;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const at = (name        ) => gl.getUniformLocation(program, name);
    const uniforms = {
      res: at('res'), pos: at('pos'), age: at('age'), seed: at('seed'), size: at('size'),
      k: at('k'), time: at('time'), scroll: at('scroll'),
    };

    /* Drops remember their place on the page, so they stay put when it scrolls. */
    const place = new Float32Array(DROPS * 2);
    const pos = new Float32Array(DROPS * 2);
    const seed = new Float32Array(DROPS);
    const size = new Float32Array(DROPS).fill(110);
    const born = new Array        (DROPS).fill(-99);
    const covers = Array.from(document.querySelectorAll             ('.light'));
    let next = 0;
    let frame = 0;
    let last = 0;
    let lastScroll = -1;
    let dirty = true;
    let lost = false;

    const covered = () =>
      covers.some((cover) => {
        const { top, bottom } = cover.getBoundingClientRect();
        return top <= 0 && bottom >= innerHeight;
      });

    const draw = (stamp        ) => {
      frame = 0;
      if (lost || document.hidden) return;
      if (!still.matches) wake();
      const now = performance.now() / 1000;
      const age = born.map((time) => (still.matches && time > 0 ? 1.6 : now - time));
      const busy = dirty || scrollY !== lastScroll || age.some((value) => value < LIFE);
      if ((!busy && stamp - last < 32) || covered()) return;
      last = stamp;
      lastScroll = scrollY;
      dirty = false;

      const width = Math.round(innerWidth * SCALE);
      const height = Math.round(canvas.clientHeight * SCALE);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      for (let i = 0; i < DROPS; i++) {
        pos[i * 2] = place[i * 2];
        pos[i * 2 + 1] = place[i * 2 + 1] - scrollY;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uniforms.res, width, height);
      gl.uniform1f(uniforms.k, SCALE);
      gl.uniform1f(uniforms.time, still.matches ? 40 : 40 + now);
      gl.uniform1f(uniforms.scroll, scrollY);
      gl.uniform2fv(uniforms.pos, pos);
      gl.uniform1fv(uniforms.age, age);
      gl.uniform1fv(uniforms.seed, seed);
      gl.uniform1fv(uniforms.size, size);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      sky.drawn?.(canvas, scrollY);
      canvas.dataset.on = '';
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const refresh = () => {
      dirty = true;
      wake();
    };

    addEventListener('resize', refresh);
    addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', refresh);
    addEventListener('pageshow', refresh);
    still.addEventListener('change', refresh);
    canvas.addEventListener('webglcontextlost', () => {
      lost = true;
      canvas.hidden = true;
    });

    drop = (clientX, clientY, unit = 110) => {
      const i = next;
      next = (next + 1) % DROPS;
      place.set([clientX, clientY + scrollY], i * 2);
      born[i] = performance.now() / 1000;
      seed[i] = Math.random() * 40;
      size[i] = unit;
      refresh();
    };
    wake();
  }

  return { sky, mountSky, drop: (x, y, size) => drop(x, y, size) };
})();

// ---------- the glass panels ----------
const mountPanels = (() => {
  // Panels of liquid glass, drawn on one canvas that lies between the page and its
  // text. They are metaballs (shapes joined by a smooth minimum of their distances):
  // drops travel along the edge of a panel, let go, and flow back into it or into the
  // panel next door. The glass bends what lies behind it at its edges and carries an
  // aurora in the colour of its project.
  //
  // The canvas scrolls with the document and is moved only now and then, so the
  // outlines never lag behind the text. Only the areas around panels are drawn.

  const BOXES = 5;
  const BALLS = 16;
  const REACH = 78; // how far liquid can get from its panel, px
  const GROW = 1250;

  const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAGMENT = `precision highp float;
  uniform vec2 origin,page;uniform float k,H,time,join,round_,light;uniform vec3 pane;
  uniform vec4 box[${BOXES}];uniform vec3 tints[${BOXES}];
  uniform vec4 ball[${BALLS}];uniform vec3 hue[${BALLS}];
  uniform int boxes,balls;uniform sampler2D tile,sky;
  float h1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
  float n1(float p){float i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
  vec3 sdBox(vec2 p,vec4 b){
    float r=min(round_,min(b.z,b.w));
    vec2 q=p-b.xy,s=vec2(q.x<0.?-1.:1.,q.y<0.?-1.:1.),w=abs(q)-b.zw+r;
    float g=max(w.x,w.y),l=length(max(w,0.));
    return vec3((g>0.?l:g)-r,s*(g>0.?max(w,0.)/max(l,1e-4):(w.x>w.y?vec2(1,0):vec2(0,1))));
  }
  vec3 join3(vec3 a,vec3 b,float r,out float m){
    float t=clamp(.5+.5*(a.x-b.x)/r,0.,1.);m=t;
    return vec3(mix(a.x,b.x,t)-r*t*(1.-t),mix(a.yz,b.yz,t));
  }
  // The light inside one panel: x is its strength, y its bright lower hem.
  vec2 inner(vec2 p,vec4 self){
    vec2 u=p-(self.xy-self.zw);float h=self.w*2.;
    float x=u.x/230.+self.x*.0043+self.y*.013;vec2 sum=vec2(0.);
    for(int i=0;i<2;i++){
      float f=float(i),t=time*(.10+f*.05);
      float fold=x*(1.5+f*.9)+n1(x*1.7+t+f*9.)*1.6+t*.6;
      float hem=h*(.36+f*.2)+(n1(fold*.9+f*31.)-.5)*min(h*.42,130.);
      float ray=.35+.65*n1(fold*9.+t*2.);ray*=.45+.55*n1(fold*2.3-t);
      float y=hem-u.y;
      float v=smoothstep(-min(h*.09,26.),4.,y)*exp(-max(y,0.)/min(h*.34,150.))*ray;
      sum+=v*vec2(1.-f*.35,exp(-max(y,0.)/34.));
    }
    return sum;
  }
  void main(){
    vec2 p=origin+vec2(gl_FragCoord.x,H-gl_FragCoord.y)/k;
    vec3 d=vec3(1e4,0.,0.),dye=vec3(0.),tint=vec3(0.);
    vec4 self=box[0];float m,own=0.,drop=0.,best=1e4;
    for(int i=0;i<${BOXES};i++){
      if(i>=boxes)break;
      vec3 b=sdBox(p,box[i]);
      if(b.x<best){best=b.x;self=box[i];tint=tints[i];}
      d=join3(d,b,join,m);
    }
    if(best>-72.)for(int i=0;i<${BALLS};i++){
      if(i>=balls)break;
      vec2 q=p-ball[i].xy;float l=length(q);
      if(l>ball[i].z+join+30.)continue;
      d=join3(d,vec3(l-ball[i].z,q/max(l,1e-3)),join,m);
      dye=mix(dye,hue[i],m);own=mix(own,ball[i].w,m);drop=mix(drop,1.,m);
    }
    float edge=clamp(.5-d.x*k,0.,1.),in_=-d.x;
    float shade=exp(-max(d.x,0.)/mix(9.,7.,light))*mix(.42,.20,light)*smoothstep(34.,20.,d.x);
    if(edge<=0.){gl_FragColor=vec4(vec3(.02,.035,.08)*shade,shade);return;}
    vec3 ink=mix(vec3(.040,.058,.108),vec3(.965,.973,.985),light);
    vec3 ice=mix(vec3(.62,.70,.86),vec3(.40,.48,.66),light);
    float dyed=step(.001,tint.r+tint.g+tint.b);
    vec2 g=normalize(d.yz+1e-5);

    // The surface is flat in the middle and curls down at the edge,
    // where it bends whatever lies behind it: the sky, or the marbled silver.
    float s=clamp(1.-in_/mix(30.,20.,drop),0.,1.);
    float slope=s*s;
    vec2 q=p-g*slope*mix(58.,34.,drop);
    vec3 back;
    if(light>.5){
      back=texture2D(tile,(q-page)/1024.).rgb;
      back=mix(vec3(.90,.914,.937),back,1.7);
    }else{
      // The background itself, ink clouds included; colours part a little at the edge.
      vec2 v=(q-vec2(0.,pane.z))/pane.xy,e=g*slope*7./pane.xy;
      back=vec3(texture2D(sky,v-e).r,texture2D(sky,v).g,texture2D(sky,v+e).b)*(1.+slope*.9);
    }
    // The body is calm, so words stay readable; the edge is clear.
    float calm=(1.-s)*(1.-drop);
    vec3 c=mix(back,ink,calm*mix(.52,.62,light));
    float room=smoothstep(4.,34.,-best);
    vec2 l=inner(q,self)*room;
    c+=mix(ice*.24,(ice-1.)*.30,light)*l.x;
    c=mix(c,mix(tint,ink,light*.35),clamp(l.y,0.,1.)*.28*dyed);
    // Light from the panel's own colour gathers in the edge and in its drop.
    c=mix(c,tint,dyed*slope*(.10+.22*n1(p.x/90.+p.y/70.+time*.2)));
    c=mix(c,dye*(.55+.75*(1.-s)),own*.72);
    // Lit from the upper left; the light leaves through the opposite side.
    float u=dot(g,vec2(-.55,-.835));
    float line=smoothstep(2.6,.6,in_),glow=pow(s,3.);
    float hot=pow(max(u,0.),2.)+.62*pow(max(-u,0.),3.);
    c*=1.-mix(.30,.16,light)*glow*(1.-abs(u));
    c+=mix(vec3(.62,.70,.86),vec3(.55),light)*glow*hot*.30;
    c=mix(c,vec3(1.),line*(.16+.80*hot)*mix(.85,1.,light));
    c=mix(c,vec3(.35,.42,.58),light*smoothstep(1.4,.3,in_)*(1.-hot)*.55);
    // A drop is a lens: a small window of light, and a bright pool opposite it.
    float spot=smoothstep(.35,.0,length(g*(1.-in_/14.)-vec2(-.34,-.50)));
    c+=drop*(spot*.55+glow*max(-u,0.)*.30);
    gl_FragColor=vec4(c*edge+vec3(.02,.035,.08)*shade*(1.-edge),edge+shade*(1.-edge));
  }`;

  /** Without WebGL nothing happens here and the panels keep their plain CSS look. */
  function mountPanels() {
    const root = document.documentElement;
    const canvas = document.querySelector                   ('[data-panels]');
    const gl = canvas?.getContext('webgl', { antialias: false, premultipliedAlpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!canvas || !gl) return;

    const compile = (type        , source        ) => {
      const shader = gl.createShader(type) ;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
          return shader;
    };
    const program = gl.createProgram() ;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.SCISSOR_TEST);
    const at = (name        ) => gl.getUniformLocation(program, name);
    const u = {
      origin: at('origin'), k: at('k'), H: at('H'), time: at('time'), join: at('join'), round: at('round_'),
      light: at('light'), box: at('box'), ball: at('ball'), hue: at('hue'),
      boxes: at('boxes'), balls: at('balls'), tints: at('tints'), page: at('page'), pane: at('pane'),
    };

    /* The sky behind the glass, copied from the background after each drawing. */
    gl.uniform1i(at('sky'), 1);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([14, 21, 38]));
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const pane                           = [innerWidth, innerHeight, scrollY];
    sky.drawn = (source, scroll) => {
      if (lost) return;
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      gl.activeTexture(gl.TEXTURE0);
      pane.splice(0, 3, source.clientWidth, source.clientHeight, scroll);
    };
    gl.activeTexture(gl.TEXTURE0);

    /* The marble of the light sections, so the glass can bend it. */
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([230, 233, 239]));
    const marble = new Image();
    marble.onload = () => {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, marble);
      gl.generateMipmap(gl.TEXTURE_2D);
      refresh();
    };
    marble.src = MARBLE;

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const panels          = Array.from(document.querySelectorAll             ('.glass-panel')).map((element, i) => {
      const color = getComputedStyle(element).getPropertyValue('--p').trim();
      const hex = /^#([0-9a-f]{6})$/i.exec(color)?.[1];
      const part = (from        ) => parseInt(hex .slice(from, from + 2), 16) / 255;
      return {
        element,
        ground: element.closest             ('.light'),
        light: element.closest('.light') ? 1 : 0,
        tint: hex ? [part(0), part(2), part(4)] : [0, 0, 0],
        seen: 0,
        wait: parseFloat(getComputedStyle(element).getPropertyValue('--wait')) || 0,
        seed: i * 7.31 + 1.7,
        x: 0, y: 0, w: 0, h: 0,
      };
    });

    let frame = 0;
    let last = 0;
    let top = 0;
    let height = 0;
    let scale = 1;
    let fresh = true;
    let lost = false;
    let budget = 2.2e6; // pixels on the canvas; falls on slow machines
    let slow = 0;
    let before = 0;
    const pointer = { x: 0, y: 0, goalX: 0, goalY: 0, r: 0, goal: 0 };

    /** Puts the canvas around the window, with some room so it can scroll along. */
    const place = () => {
      const width = document.documentElement.clientWidth;
      const room = Math.round(innerHeight * 0.22);
      const total = document.body.offsetHeight; // not scrollHeight: the canvas itself would hold the page tall
      const want = Math.min(innerHeight + room * 2, total);
      const spare = Math.min(room, (want - innerHeight) / 2);
      const edgeTop = scrollY - top;
      const edgeBottom = top + height - scrollY - innerHeight;
      const free = (edge        , stop         ) => edge > spare * 0.35 || stop;
      if (
        !fresh && want === height &&
        free(edgeTop, top <= 0) && free(edgeBottom, top + height >= total - 1)
      ) return false;
      fresh = false;
      height = want;
      top = Math.round(Math.max(0, Math.min(scrollY - spare, total - want)));
      scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(budget / (width * height)));
      const w = Math.round(width * scale);
      const h = Math.round(height * scale);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      canvas.style.cssText = `top:${top}px;width:${width}px;height:${height}px`;
      return true;
    };

    /** A point on the outline of a panel, `out` pixels away from it. */
    const along = (p       , w        , h        , s        , out        )                   => {
      let q = (((s % 1) + 1) % 1) * (w + h) * 4;
      if (q < 2 * w) return [p.x - w + q, p.y - h - out];
      q -= 2 * w;
      if (q < 2 * h) return [p.x + w + out, p.y - h + q];
      q -= 2 * h;
      if (q < 2 * w) return [p.x + w - q, p.y + h + out];
      q -= 2 * w;
      return [p.x - w - out, p.y + h - q];
    };

    const draw = (stamp        ) => {
      frame = 0;
      if (lost || document.hidden) return;
      if (!still.matches) wake();
      const moved = place();

      let busy = moved || Math.abs(pointer.goal - pointer.r) > 0.3;
      const visible = panels.filter((p) => {
        const rect = p.element.getBoundingClientRect();
        if (!rect.width) return false;
        p.w = rect.width / 2;
        p.h = rect.height / 2;
        p.x = rect.left + p.w;
        p.y = rect.top + scrollY + p.h;
        if (!p.seen && (still.matches || p.element.classList.contains('is-in'))) p.seen = stamp + p.wait;
        if (p.seen && stamp - p.seen < GROW + 100) busy = true;
        return p.seen && p.y + p.h + REACH > top && p.y - p.h - REACH < top + height;
      });
      // Several long frames in a row: draw fewer pixels rather than fewer frames.
      const took = stamp - before;
      before = stamp;
      slow = took > 24 && took < 200 ? slow + 1 : Math.max(0, slow - 0.34);
      if (slow > 8 && budget > 5e5) {
        budget *= 0.62;
        slow = -20;
        fresh = true;
      }
      if (!busy && stamp - last < 30) return;
      last = stamp;

      const small = innerWidth < 640;
      const time = still.matches ? 40 : 40 + stamp / 1000;
      pointer.x += (pointer.goalX - pointer.x) * 0.16;
      pointer.y += (pointer.goalY - pointer.y) * 0.16;
      pointer.r += (pointer.goal - pointer.r) * 0.12;

      const shapes = visible.map((p) => {
        const t = still.matches ? 1 : Math.max(0, Math.min(1, (stamp - p.seen) / GROW));
        const w = p.w * (1 - (1 - t) ** 4);
        const h = p.h * (1 - (1 - t) ** 3);
        const balls             = [];
        const count = small ? 2 : 4;
        const unit = small ? 0.7 : 1.2;
        for (let i = 0; i < count; i++) {
          const phase = p.seed + i * 2.4;
          const s = p.seed * 0.37 + i / count + time * 0.011 * (i % 2 ? -1 : 1) + Math.sin(time * 0.13 + phase) * 0.03;
          // Mostly under the surface; now and then a drop swells out and lets go.
          const swell = Math.max(0, Math.sin(time * 0.42 + phase * 1.9)) ** 1.6;
          const r = (9 + 5 * swell + 3 * Math.sin(phase * 5)) * unit;
          const [x, y] = along(p, w, h, s, (-13 + 50 * swell) * unit);
          balls.push([x, y, Math.max(0, r * Math.min(1, t * 2)), i === 0 && p.tint[0] + p.tint[1] + p.tint[2] ? 1 : 0]);
        }
        return { p, w, h, balls, t };
      });

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.scissor(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.k, scale);
      gl.uniform1f(u.H, canvas.height);
      gl.uniform2f(u.origin, 0, top);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.join, small ? 18 : 34);
      gl.uniform1f(u.round, small ? 24 : 32);
      gl.uniform3fv(u.pane, pane);

      for (const shape of shapes) {
        const { p, w, h } = shape;
        if (!shape.t) continue;
        const near = shapes.filter(
          (o) => Math.abs(o.p.x - p.x) < o.w + w + REACH * 2 && Math.abs(o.p.y - p.y) < o.h + h + REACH * 2,
        );
        const boxes = new Float32Array(BOXES * 4);
        const tints = new Float32Array(BOXES * 3);
        near.slice(0, BOXES).forEach((o, i) => {
          boxes.set([o.p.x, o.p.y, o.w, o.h], i * 4);
          tints.set(o.p.tint, i * 3);
        });
        const drops = near.flatMap((o) => o.balls.map((ball) => ({ ball, tint: o.p.tint })));
        if (pointer.r > 0.5) drops.push({ ball: [pointer.x, pointer.y, pointer.r, 0], tint: p.tint });
        const chosen = drops.slice(0, BALLS);
        const balls = new Float32Array(BALLS * 4);
        const hue = new Float32Array(BALLS * 3);
        chosen.forEach(({ ball, tint }, i) => {
          balls.set(ball, i * 4);
          hue.set(tint, i * 3);
        });
        const left = Math.floor((p.x - w - REACH) * scale);
        const bottom = Math.floor(canvas.height - (p.y + h + REACH - top) * scale);
        gl.scissor(left, bottom, Math.ceil((w + REACH) * 2 * scale), Math.ceil((h + REACH) * 2 * scale));
        gl.uniform1f(u.light, p.light);
        gl.uniform3fv(u.tints, tints);
        const ground = p.ground?.getBoundingClientRect();
        gl.uniform2f(u.page, ground ? ground.left + (ground.width - 1024) / 2 : 0, ground ? ground.top + scrollY : 0);
        gl.uniform4fv(u.box, boxes);
        gl.uniform4fv(u.ball, balls);
        gl.uniform3fv(u.hue, hue);
        gl.uniform1i(u.boxes, Math.min(near.length, BOXES));
        gl.uniform1i(u.balls, chosen.length);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const refresh = () => {
      fresh = true;
      wake();
    };

    new ResizeObserver(refresh).observe(document.body);
    addEventListener('resize', refresh);
    addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);
    still.addEventListener('change', refresh);
    canvas.addEventListener('webglcontextlost', () => {
      lost = true;
      canvas.hidden = true;
      root.classList.remove('ink-glass');
    });

    /* The pointer is a drop too: near a panel it draws the surface towards itself. */
    if (matchMedia('(hover: hover)').matches && !still.matches) {
      addEventListener('pointermove', (event) => {
        const x = event.clientX;
        const y = event.clientY + scrollY;
        const gap = Math.min(
          ...panels.map((p) => (p.seen ? Math.hypot(Math.max(0, Math.abs(x - p.x) - p.w), Math.max(0, Math.abs(y - p.y) - p.h)) : 1e4)),
        );
        if (pointer.r < 1) [pointer.x, pointer.y] = [x, y];
        pointer.goalX = x;
        pointer.goalY = y;
        pointer.goal = gap < 52 ? 21 : 0;
      }, { passive: true });
      document.addEventListener('pointerleave', () => (pointer.goal = 0));
    }

    canvas.hidden = false;
    root.classList.add('ink-glass');
    refresh();
  }

  return mountPanels;
})();

window.InkGlass = {
  /** Draws the sky and turns every .glass-panel into liquid glass. */
  start() {
    const canvas = document.querySelector('[data-sky]');
    if (canvas) mountSky(canvas);
    mountPanels();
  },
  /** Lets a drop of silver ink go at a point in the window. */
  drop,
};
})();

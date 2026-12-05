const k0="attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }",h0=`
precision highp float;
uniform float uFem; uniform vec2 uRes; uniform float uTime; uniform vec3 uRo; uniform vec3 uTa; uniform float uSel; uniform float uHover; uniform float uMode; uniform vec3 uC1; uniform vec3 uC2;

float sdEll(vec3 p, vec3 r){ float k0 = length(p/r); float k1 = length(p/(r*r)); return k0*(k0-1.0)/max(k1, 1e-5); }
float sdCap(vec3 p, vec3 a, vec3 b, float r1, float r2){
  vec3 pa = p-a, ba = b-a; float h = clamp(dot(pa,ba)/dot(ba,ba), 0.0, 1.0);
  return length(pa - ba*h) - mix(r1, r2, h);
}
float smin(float a, float b, float k){ float h = clamp(0.5+0.5*(b-a)/k, 0.0, 1.0); return mix(b, a, h) - k*h*(1.0-h); }
float smax(float a, float b, float k){ return -smin(-a, -b, k); }

// ---------------- Corps (peau) ----------------
float headPart(vec3 p, vec3 q){
  float d = sdEll(p - vec3(0.0,1.677,-0.008), vec3(0.086,0.103,0.098));
  d = smin(d, sdEll(p - vec3(0.0,1.612,0.028), vec3(0.064,0.074,0.072)), 0.035);
  d = smin(d, length(p - vec3(0.0,1.562,0.05)) - 0.028, 0.03);
  d = smin(d, sdCap(p, vec3(0.0,1.655,0.083), vec3(0.0,1.622,0.1), 0.010, 0.016), 0.015);
  d = smin(d, sdEll(q - vec3(0.088,1.64,-0.004), vec3(0.011,0.027,0.017)), 0.012);
  d = smax(d, -(length(q - vec3(0.031,1.657,0.088)) - 0.017), 0.012);
  d = smin(d, sdCap(p, vec3(0.0,1.46,-0.005), vec3(0.0,1.585,-0.005), 0.054, 0.048), 0.035);
  d = smin(d, sdCap(q, vec3(0.0,1.525,-0.03), vec3(0.15,1.445,-0.012), 0.042, 0.03), 0.05);
  return d;
}
float torsoPart(vec3 p, vec3 q){
  float d = sdEll(p - vec3(0.0,1.30,-0.004), vec3(0.165,0.15,0.104));
  d = smin(d, sdEll(p - vec3(0.0,1.19,0.0), vec3(0.148,0.13,0.098)), 0.05);
  d = smin(d, sdEll(q - vec3(0.072,1.305,0.052), vec3(0.074,0.052,0.05)), 0.035);
  d = smin(d, sdEll(p - vec3(0.0,1.06,0.012), vec3(0.128,0.14,0.094)), 0.06);
  d = smin(d, sdEll(p - vec3(0.0,0.935,0.0), vec3(0.152,0.092,0.098)), 0.05);
  d = smin(d, sdEll(q - vec3(0.07,0.895,-0.048), vec3(0.078,0.085,0.07)), 0.04);
  d = smin(d, length(q - vec3(0.188,1.402,-0.004)) - 0.056, 0.04);
  d = smin(d, sdCap(q, vec3(0.2,1.38,-0.006), vec3(0.234,1.10,-0.02), 0.045, 0.034), 0.03);
  d = smin(d, sdEll(q - vec3(0.214,1.255,0.012), vec3(0.034,0.07,0.034)), 0.025);
  d = smin(d, sdCap(q, vec3(0.234,1.10,-0.02), vec3(0.258,0.865,0.03), 0.036, 0.024), 0.02);
  d = smin(d, sdEll(q - vec3(0.24,1.035,-0.002), vec3(0.033,0.062,0.031)), 0.02);
  d = smin(d, sdEll(q - vec3(0.266,0.808,0.036), vec3(0.021,0.044,0.013)), 0.016);
  for (int i = 0; i < 4; i++) {
    float fz = 0.018 + float(i)*0.0105;
    d = smin(d, sdCap(q, vec3(0.267,0.775,fz), vec3(0.27,0.712 + abs(float(i)-1.4)*0.012,fz + 0.004), 0.0072, 0.0058), 0.008);
  }
  d = smin(d, sdCap(q, vec3(0.262,0.825,0.05), vec3(0.258,0.778,0.068), 0.009, 0.007), 0.01);
  return d;
}
float legPart(vec3 p, vec3 q){
  float d = sdEll(p - vec3(0.0,0.935,0.0), vec3(0.152,0.092,0.098));
  d = smin(d, sdEll(q - vec3(0.07,0.895,-0.048), vec3(0.078,0.085,0.07)), 0.04);
  d = smin(d, sdCap(q, vec3(0.084,0.90,0.0), vec3(0.096,0.505,0.012), 0.078, 0.05), 0.05);
  d = smin(d, sdEll(q - vec3(0.092,0.72,0.028), vec3(0.058,0.12,0.05)), 0.04);
  d = smin(d, length(q - vec3(0.097,0.49,0.02)) - 0.047, 0.03);
  d = smin(d, sdCap(q, vec3(0.097,0.48,0.004), vec3(0.1,0.085,-0.01), 0.044, 0.029), 0.025);
  d = smin(d, sdEll(q - vec3(0.1,0.335,-0.03), vec3(0.044,0.1,0.044)), 0.03);
  d = smin(d, length(q - vec3(0.1,0.075,-0.01)) - 0.03, 0.02);
  d = smin(d, sdEll(q - vec3(0.104,0.03,0.04), vec3(0.04,0.027,0.094)), 0.025);
  return d;
}
// Corps f\xE9minin dessin\xE9 \xE0 part (silhouette plus fine : cou long, buste, taille marqu\xE9e, hanches, jambes galb\xE9es)
float bodyF(vec3 p){
  vec3 q = vec3(abs(p.x), p.y, p.z);
  float d = 1e3;
  if (p.y > 1.38) {
    d = sdEll(p - vec3(0.0,1.665,0.0), vec3(0.074,0.095,0.086));
    d = smin(d, sdEll(p - vec3(0.0,1.612,0.026), vec3(0.056,0.07,0.064)), 0.035);
    d = smin(d, length(p - vec3(0.0,1.568,0.045)) - 0.024, 0.03);
    d = smin(d, sdCap(p, vec3(0.0,1.64,0.078), vec3(0.0,1.615,0.092), 0.008, 0.013), 0.012);
    d = smin(d, sdEll(p - vec3(0.0,1.68,-0.03), vec3(0.088,0.102,0.092)), 0.03);   // cheveux (volume)
    d = smin(d, sdCap(q, vec3(0.074,1.64,-0.01), vec3(0.082,1.50,-0.03), 0.022, 0.016), 0.03);  // m\xE8ches c\xF4t\xE9
    d = smin(d, sdEll(p - vec3(0.0,1.56,-0.075), vec3(0.07,0.1,0.04)), 0.04);       // nuque couverte
    d = smin(d, length(p - vec3(0.0,1.768,-0.055)) - 0.052, 0.03);                   // chignon
    d = smin(d, sdCap(p, vec3(0.0,1.45,-0.004), vec3(0.0,1.585,-0.004), 0.037, 0.033), 0.03); // cou
    d = smin(d, sdCap(q, vec3(0.0,1.5,-0.012), vec3(0.14,1.425,-0.008), 0.03, 0.036), 0.05);  // \xE9paule
  }
  if (p.y > 0.7 && p.y < 1.62) {
    d = smin(d, sdEll(p - vec3(0.0,1.30,-0.004), vec3(0.122,0.12,0.082)), 0.05);
    d = smin(d, sdEll(q - vec3(0.06,1.262,0.07), vec3(0.058,0.062,0.056)), 0.028);    // poitrine
    d = smin(d, sdEll(q - vec3(0.058,1.232,0.082), vec3(0.046,0.042,0.036)), 0.025);  // galbe bas
    d = smin(d, sdEll(p - vec3(0.0,1.17,0.0), vec3(0.104,0.09,0.074)), 0.05);
    d = smin(d, sdEll(p - vec3(0.0,1.08,0.004), vec3(0.078,0.075,0.058)), 0.06);       // taille
    d = smin(d, sdEll(p - vec3(0.0,0.99,0.008), vec3(0.096,0.07,0.07)), 0.06);
    d = smin(d, sdEll(p - vec3(0.0,0.9,-0.004), vec3(0.146,0.11,0.098)), 0.09);        // bassin (courbe douce)
    d = smin(d, sdEll(q - vec3(0.07,0.87,-0.058), vec3(0.075,0.085,0.062)), 0.07);     // fessiers (discrets)
    d = smin(d, sdCap(q, vec3(0.066,1.07,0.0), vec3(0.122,0.93,-0.004), 0.05, 0.066), 0.07);   // flanc : relie la taille aux hanches sans marche
    d = smin(d, length(q - vec3(0.158,1.402,-0.006)) - 0.04, 0.04);
    d = smin(d, sdCap(q, vec3(0.168,1.39,-0.006), vec3(0.205,1.15,-0.012), 0.04, 0.03), 0.03);
    d = smin(d, sdCap(q, vec3(0.205,1.15,-0.012), vec3(0.232,0.91,0.02), 0.03, 0.021), 0.02);
    d = smin(d, sdEll(q - vec3(0.238,0.855,0.03), vec3(0.02,0.05,0.014)), 0.014);
    d = smin(d, sdCap(q, vec3(0.236,0.88,0.036), vec3(0.24,0.80,0.05), 0.012, 0.008), 0.01);
  }
  if (p.y < 1.0) {
    d = smin(d, sdCap(q, vec3(0.088,0.88,0.0), vec3(0.078,0.5,0.012), 0.092, 0.06), 0.07);
    d = smin(d, length(q - vec3(0.077,0.49,0.014)) - 0.054, 0.03);
    d = smin(d, sdCap(q, vec3(0.077,0.48,0.0), vec3(0.08,0.09,-0.008), 0.05, 0.028), 0.03);
    d = smin(d, sdEll(q - vec3(0.078,0.37,-0.026), vec3(0.046,0.1,0.05)), 0.03);     // mollet
    d = smin(d, sdEll(q - vec3(0.082,0.03,0.04), vec3(0.034,0.026,0.09)), 0.025);
  }
  return d;
}
float body(vec3 p){
  float bound = sdCap(p, vec3(0.0,0.02,0.0), vec3(0.0,1.84,0.0), 0.34, 0.34);
  if (bound > 0.06) return bound;
  if (uFem > 0.5) return bodyF(p);
  vec3 q = vec3(abs(p.x), p.y, p.z);
  float d = 1e3;
  if (p.y > 1.36) d = headPart(p, q);
  if (p.y > 0.66 && p.y < 1.62) d = smin(d, torsoPart(p, q), 0.04);
  if (p.y < 1.02) d = smin(d, legPart(p, q), 0.04);
  return d;
}

// ---------------- Organes ----------------
// r\xE9gions : 1 t\xEAte 2 gorge 3 poitrine 4 ventre 5 bas-ventre 6 dos/reins 7 bras 8 jambes
vec2 organs(vec3 p){
  vec3 q = vec3(abs(p.x), p.y, p.z);
  vec2 r = vec2(1e3, 0.0);
  if (p.y > 1.52) {
    float br = sdEll(q - vec3(0.033,1.69,-0.012), vec3(0.042,0.054,0.079)) + 0.0035*sin(p.x*130.0)*sin(p.y*120.0)*sin(p.z*110.0);
    br = min(br, sdEll(p - vec3(0.0,1.633,-0.058), vec3(0.048,0.024,0.03)));
    r = vec2(br, 1.0);
  }
  if (p.y > 1.36 && p.y < 1.6) {
    float t = sdCap(p, vec3(0.0,1.37,0.022), vec3(0.0,1.53,0.02), 0.011, 0.012) + 0.0018*sin(p.y*300.0);
    if (t < r.x) r = vec2(t, 2.0);
  }
  if (p.y > 0.8 && p.y < 1.45) {
    float beat = 1.0 + 0.07*sin(uTime*7.0)*smoothstep(0.6,1.0,sin(uTime*3.5));
    float lu = sdEll(q - vec3(0.068,1.28,-0.006), vec3(0.058,0.108,0.06));
    lu = smax(lu, -(length(p - vec3(0.032,1.215,0.05)) - 0.052), 0.02);
    if (lu < r.x) r = vec2(lu, 3.0);
    vec3 hp = p - vec3(0.022,1.228,0.042); float a = -0.55; hp.xy = mat2(cos(a),-sin(a),sin(a),cos(a))*hp.xy;
    float he = sdEll(hp/beat, vec3(0.04,0.054,0.037))*beat;
    he = min(he, sdCap(p, vec3(0.006,1.262,0.03), vec3(0.004,1.33,0.008), 0.012, 0.011));
    if (he < r.x) r = vec2(he, 3.5);
    float li = sdEll(p - vec3(-0.048,1.115,0.03), vec3(0.085,0.046,0.062));
    if (li < r.x) r = vec2(li, 4.2);
    float st = smin(sdEll(p - vec3(0.058,1.10,0.034), vec3(0.048,0.034,0.034)), sdEll(p - vec3(0.03,1.07,0.042), vec3(0.04,0.024,0.03)), 0.02);
    if (st < r.x) r = vec2(st, 4.0);
    float lg = min(min(sdCap(p, vec3(-0.086,0.93,0.03), vec3(-0.086,1.03,0.032), 0.016, 0.016), sdCap(p, vec3(-0.086,1.035,0.036), vec3(0.086,1.035,0.036), 0.016, 0.016)), sdCap(p, vec3(0.086,1.03,0.032), vec3(0.078,0.92,0.03), 0.015, 0.014));
    lg += 0.003*sin((p.x+p.y)*170.0);
    if (lg < r.x) r = vec2(lg, 4.6);
    float si = sdEll(p - vec3(0.0,0.975,0.042), vec3(0.068,0.05,0.038)) + 0.006*sin(p.x*150.0+p.y*60.0)*sin(p.y*140.0-p.z*50.0);
    if (si < r.x) r = vec2(si, 4.5);
    float ki = sdEll(q - vec3(0.062,1.035,-0.056), vec3(0.021,0.039,0.017));
    if (ki < r.x) r = vec2(ki, 6.0);
    float bl = sdEll(p - vec3(0.0,0.885,0.042), vec3(0.03,0.026,0.026));
    if (bl < r.x) r = vec2(bl, 5.0);
  }
  return r;
}

// ---------------- Squelette ----------------
float skeleton(vec3 p){
  vec3 q = vec3(abs(p.x), p.y, p.z);
  float d = 1e3;
  if (p.y > 1.52) {
    d = abs(sdEll(p - vec3(0.0,1.677,-0.008), vec3(0.079,0.096,0.09))) - 0.0045;
    d = smax(d, -(length(q - vec3(0.03,1.655,0.08)) - 0.02), 0.006);
    d = min(d, max(abs(sdEll(p - vec3(0.0,1.598,0.024), vec3(0.054,0.042,0.06))) - 0.004, p.y - 1.605));
  }
  d = min(d, sdCap(p, vec3(0.0,0.95,-0.07), vec3(0.0,1.585,-0.045), 0.012, 0.009) + 0.0035*sin(p.y*190.0));
  if (p.y > 1.05 && p.y < 1.46) {
    float rib = abs(sdEll(p - vec3(0.0,1.245,0.0), vec3(0.134,0.152,0.09))) - 0.0042;
    float stripes = abs(fract((p.y + 0.22*p.z)*27.0) - 0.5)/27.0 - 0.0062;
    rib = max(rib, stripes);
    rib = max(rib, abs(p.y - 1.255) - 0.15);
    rib = max(rib, -(0.016 - abs(p.x)) * step(0.03, p.z));
    d = min(d, rib);
    d = min(d, sdCap(p, vec3(0.0,1.18,0.092), vec3(0.0,1.37,0.098), 0.012, 0.01));
    d = min(d, sdCap(q, vec3(0.012,1.415,0.062), vec3(0.168,1.432,0.0), 0.0085, 0.007));
  }
  if (p.y > 0.82 && p.y < 1.02) {
    float pel = max(abs(sdEll(p - vec3(0.0,0.94,-0.012), vec3(0.125,0.068,0.078))) - 0.0035, p.y - 0.99);
    pel = max(pel, -max(0.042 - abs(p.x), p.y - 0.905));
    pel = max(pel, -(sdEll(q - vec3(0.06,0.9,0.05), vec3(0.03,0.025,0.06))));
    d = min(d, pel);
  }
  d = min(d, sdCap(q, vec3(0.205,1.395,-0.005), vec3(0.234,1.11,-0.02), 0.012, 0.009));
  d = min(d, sdCap(q, vec3(0.236,1.09,-0.026), vec3(0.258,0.87,0.022), 0.0075, 0.006));
  d = min(d, sdCap(q, vec3(0.238,1.09,-0.012), vec3(0.262,0.87,0.04), 0.0068, 0.006));
  d = min(d, length(q - vec3(0.08,0.915,0.0)) - 0.02);
  d = min(d, sdCap(q, vec3(0.08,0.915,0.0), vec3(0.097,0.51,0.012), 0.013, 0.011));
  d = min(d, length(q - vec3(0.098,0.49,0.062)) - 0.014);
  d = min(d, sdCap(q, vec3(0.097,0.47,0.006), vec3(0.1,0.09,-0.008), 0.011, 0.009));
  d = min(d, sdCap(q, vec3(0.113,0.46,-0.012), vec3(0.113,0.1,-0.016), 0.0055, 0.005));
  return d;
}

vec3 organColor(float id){
  if (id < 1.5) return vec3(0.95,0.62,0.92);
  if (id < 2.5) return vec3(0.55,0.88,1.0);
  if (id < 3.2) return vec3(1.0,0.55,0.62);
  if (id < 3.7) return vec3(1.0,0.22,0.3);
  if (id < 4.1) return vec3(1.0,0.72,0.42);
  if (id < 4.3) return vec3(0.85,0.32,0.28);
  if (id < 4.55) return vec3(1.0,0.62,0.5);
  if (id < 4.7) return vec3(0.95,0.5,0.62);
  if (id < 5.5) return vec3(1.0,0.86,0.4);
  return vec3(0.9,0.3,0.38);
}
float regionOf(float id){ return id >= 6.0 ? 6.0 : (id >= 4.0 && id < 5.0 ? 4.0 : floor(id + 0.01)); }

vec3 nrm(vec3 p){
  vec2 e = vec2(0.0012, 0.0);
  return normalize(vec3(body(p+e.xyy)-body(p-e.xyy), body(p+e.yxy)-body(p-e.yxy), body(p+e.yyx)-body(p-e.yyx)));
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float line(float v, float w){ return smoothstep(w, 0.0, abs(fract(v) - 0.5) - (0.5 - w)); }

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5*uRes) / uRes.y;
  vec3 ww = normalize(uTa - uRo), uu = normalize(cross(ww, vec3(0.0,1.0,0.0))), vv = cross(uu, ww);
  vec3 rd = normalize(uv.x*uu + uv.y*vv + 1.9*ww);
  vec3 cyan = uC1, violet = uC2;
  vec3 col = vec3(0.0);

  // Lueur douce sous les pieds (sans anneau autour du corps)
  if (rd.y < 0.0) {
    float tp = -uRo.y / rd.y; vec3 pp = uRo + rd*tp; float rr = length(pp.xz);
    col += mix(cyan, violet, 0.5) * 0.10 * smoothstep(0.45,0.0,rr);
  }

  // Bo\xEEte englobante du corps (le corps tient dans la capsule de rayon 0.40 de body()) :
  // les rayons qui la manquent ne calculent rien, et les autres s'arr\xEAtent \xE0 sa sortie.
  vec3 inv = 1.0 / (rd + vec3(1e-5));
  vec3 bA = (vec3(-0.42, -0.42, -0.42) - uRo) * inv, bB = (vec3(0.42, 2.2, 0.42) - uRo) * inv;
  vec3 bLo = min(bA, bB), bHi = max(bA, bB);
  float tN = max(max(bLo.x, bLo.y), max(bLo.z, 0.0));
  float tF = min(min(bHi.x, bHi.y), bHi.z);
  float t = tN; bool hit = false;
  if (tF > tN) {
    for (int i = 0; i < 110; i++) {
      vec3 p = uRo + rd*t; float d = body(p);
      if (d < 0.0006) { hit = true; break; }
      t += d * 0.92; if (t > tF) break;
    }
  }
  if (hit) {
    vec3 p = uRo + rd*t; vec3 n = nrm(p);
    float ndv = max(dot(n, -rd), 0.0);
    float fres = pow(1.0 - ndv, 2.4);
    vec3 L = normalize(vec3(0.5, 0.8, 0.6));
    float spec = pow(max(dot(reflect(rd, n), L), 0.0), 36.0);
    float diff = max(dot(n, L), 0.0);
    float skinA = uMode < 0.5 ? 1.0 : 0.45;
    // Maillage anatomique : lignes horizontales et m\xE9ridiens
    float lat = line(p.y*48.0, 0.06);
    float lon = line(atan(p.z, p.x)*5.0/3.1416 + 0.5, 0.05) * smoothstep(0.2, 0.6, ndv);
    float beamY = 0.9 + 0.95*sin(uTime*0.55);
    float beam = exp(-abs(p.y - beamY)*44.0);
    vec3 tint = mix(cyan, violet, smoothstep(0.1, 1.9, p.y + 0.2*n.x) * 0.55);
    vec3 shell = tint * (0.035 + fres*1.5 + diff*0.05 + (lat + lon)*0.09*(0.4 + fres)) * skinA;
    shell += vec3(0.85,0.97,1.0) * (spec*0.35*skinA + beam*0.45);

    // Int\xE9rieur : organes et squelette en volume
    vec3 inner = vec3(0.0); float tt = 0.0;
    float orgK = uMode > 1.5 ? 0.35 : (uMode > 0.5 ? 1.8 : 1.0);
    float bonK = uMode > 1.5 ? 2.2 : (uMode > 0.5 ? 0.25 : 0.5);
    for (int j = 0; j < 40; j++) {
      vec3 q = p + rd*tt;
      vec2 o = organs(q);
      float reg = regionOf(o.y);
      float selB = (abs(reg - uSel) < 0.5 ? 2.4 : 1.0) * (abs(reg - uHover) < 0.5 ? 1.5 : 1.0);
      float dens = exp(-max(o.x, 0.0)*85.0) * (o.x < 0.0 ? 1.4 : 1.0);
      inner += organColor(o.y) * dens * 0.05 * selB * orgK;
      float sk = skeleton(q);
      inner += vec3(0.85,0.95,1.0) * exp(-max(sk, 0.0)*260.0) * 0.045 * bonK;
      tt += 0.0095;
      if (body(q) > 0.003) break;
    }
    col += shell + inner;
    // Effet hologramme : fines lignes de balayage et reflet froid sur les bords
    col *= 0.9 + 0.1 * sin(p.y * 260.0 - uTime * 2.0);
    col += mix(cyan, violet, 0.35) * pow(fres, 3.0) * 0.08;

    if (uSel > 0.5) {
      float zone = 0.0;
      if (abs(uSel-1.0)<0.5) zone = smoothstep(1.5,1.56,p.y);
      else if (abs(uSel-2.0)<0.5) zone = smoothstep(1.39,1.43,p.y)*smoothstep(1.58,1.53,p.y)*smoothstep(0.11,0.08,abs(p.x));
      else if (abs(uSel-3.0)<0.5) zone = smoothstep(1.12,1.17,p.y)*smoothstep(1.45,1.40,p.y)*smoothstep(0.21,0.17,abs(p.x))*smoothstep(-0.04,0.0,p.z);
      else if (abs(uSel-4.0)<0.5) zone = smoothstep(0.94,0.99,p.y)*smoothstep(1.17,1.12,p.y)*smoothstep(0.19,0.15,abs(p.x))*smoothstep(-0.04,0.0,p.z);
      else if (abs(uSel-5.0)<0.5) zone = smoothstep(0.76,0.84,p.y)*smoothstep(0.99,0.94,p.y)*smoothstep(0.19,0.15,abs(p.x))*smoothstep(-0.04,0.0,p.z);
      else if (abs(uSel-6.0)<0.5) zone = smoothstep(0.84,0.9,p.y)*smoothstep(1.48,1.43,p.y)*smoothstep(0.21,0.17,abs(p.x))*smoothstep(0.0,-0.04,p.z);
      else if (abs(uSel-7.0)<0.5) zone = smoothstep(0.17,0.2,abs(p.x))*step(0.7,p.y)*step(p.y,1.44);
      else if (abs(uSel-8.0)<0.5) zone = smoothstep(0.82,0.78,p.y)*step(0.015,abs(p.x));
      col += cyan * zone * (0.22 + 0.18*sin(uTime*4.0)) * (0.4 + fres);
    }
  }

  for (int k = 0; k < 16; k++) {
    float fk = float(k);
    vec3 mp = vec3(sin(fk*3.7 + uTime*0.21)*0.6, mod(fk*0.15 + uTime*0.045, 1.95), cos(fk*2.3 + uTime*0.17)*0.6);
    vec3 w = mp - uRo; float along = dot(w, rd);
    float dist = length(w - rd*along);
    col += mix(cyan, violet, fract(fk*0.37)) * 0.000018 / (dist*dist + 0.00003) * smoothstep(0.0,0.2,mp.y) * smoothstep(1.95,1.6,mp.y);
  }

  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.012;
  col = 1.0 - exp(-col * 1.32);
  col = pow(col, vec3(0.95));
  float a = clamp(max(col.r, max(col.g, col.b)) * 1.25, 0.0, 1.0);
  gl_FragColor = vec4(col, a);
}`,L=(r,o,l)=>Math.hypot(r,o,l);function h(r,o,l,v,p,c){const t=L(r/v,o/p,l/c),i=L(r/(v*v),o/(p*p),l/(c*c));return t*(t-1)/Math.max(i,1e-5)}function E(r,o,l,v,p){const c=[r[0]-o[0],r[1]-o[1],r[2]-o[2]],t=[l[0]-o[0],l[1]-o[1],l[2]-o[2]],i=Math.min(1,Math.max(0,(c[0]*t[0]+c[1]*t[1]+c[2]*t[2])/(t[0]**2+t[1]**2+t[2]**2)));return L(c[0]-t[0]*i,c[1]-t[1]*i,c[2]-t[2]*i)-(v+(p-v)*i)}const d=(r,o,l)=>{const v=Math.min(1,Math.max(0,.5+.5*(o-r)/l));return o+(r-o)*v-l*v*(1-v)};let Z=0;function A0(r,o,l){const v=[r,o,l],p=[Math.abs(r),o,l],c=p[0];let t=h(r,o-1.665,l,.074,.095,.086);return t=d(t,h(r,o-1.68,l+.03,.082,.1,.088),.03),t=d(t,E(v,[0,1.45,-.004],[0,1.585,-.004],.037,.033),.03),t=d(t,E(p,[0,1.5,-.012],[.14,1.425,-.008],.03,.036),.05),t=d(t,h(r,o-1.3,l+.004,.122,.12,.082),.05),t=d(t,h(c-.06,o-1.262,l-.07,.058,.062,.056),.028),t=d(t,h(r,o-1.17,l,.104,.09,.074),.05),t=d(t,h(r,o-1.08,l-.004,.078,.075,.058),.06),t=d(t,h(r,o-.99,l-.008,.096,.07,.07),.06),t=d(t,h(r,o-.9,l+.004,.146,.11,.098),.09),t=d(t,h(c-.07,o-.87,l+.058,.075,.085,.062),.07),t=d(t,E(p,[.066,1.07,0],[.122,.93,-.004],.05,.066),.07),t=d(t,L(c-.158,o-1.402,l+.006)-.04,.04),t=d(t,E(p,[.168,1.39,-.006],[.205,1.15,-.012],.04,.03),.03),t=d(t,E(p,[.205,1.15,-.012],[.232,.91,.02],.03,.021),.02),t=d(t,E(p,[.088,.88,0],[.078,.5,.012],.092,.06),.07),t=d(t,E(p,[.078,.48,0],[.08,.09,-.008],.048,.028),.025),t=d(t,h(c-.082,o-.03,l-.04,.034,.026,.09),.025),t}function F0(r,o,l){if(Z>.5)return A0(r,o,l);const v=[r,o,l],p=[Math.abs(r),o,l],c=p[0];let t=h(r,o-1.677,l+.008,.086,.103,.098);return t=d(t,h(r,o-1.612,l-.028,.064,.074,.072),.035),t=d(t,E(v,[0,1.46,-.005],[0,1.585,-.005],.054,.048),.035),t=d(t,E(p,[0,1.525,-.03],[.15,1.445,-.012],.042,.03),.05),t=d(t,h(r,o-1.3,l+.004,.165,.15,.104),.05),t=d(t,h(r,o-1.19,l,.148,.13,.098),.05),t=d(t,h(r,o-1.06,l-.012,.128,.14,.094),.06),t=d(t,h(r,o-.935,l,.152,.092,.098),.05),t=d(t,L(c-.188,o-1.402,l+.004)-.056,.04),t=d(t,E(p,[.2,1.38,-.006],[.234,1.1,-.02],.045,.034),.03),t=d(t,E(p,[.234,1.1,-.02],[.258,.865,.03],.036,.024),.02),t=d(t,h(c-.266,o-.79,l-.036,.024,.07,.02),.016),t=d(t,E(p,[.084,.9,0],[.096,.505,.012],.078,.05),.05),t=d(t,E(p,[.097,.48,.004],[.1,.085,-.01],.044,.029),.025),t=d(t,h(c-.1,o-.335,l+.03,.044,.1,.044),.03),t=d(t,h(c-.104,o-.03,l-.04,.04,.027,.094),.025),t}export const REGION_IDS={tete:1,gorge:2,poitrine:3,ventre:4,basventre:5,dos:6,bras:7,jambes:8};const R0=Object.fromEntries(Object.entries(REGION_IDS).map(([r,o])=>[o,r]));function S0(r,o,l){const v=Math.abs(r);return o>1.555?"tete":o>1.43&&v<.1?"gorge":v>.185&&o>.7&&o<1.44?"bras":o<.8?"jambes":l<-.025&&o>.84&&o<1.47?"dos":o>1.15?"poitrine":o>.965?"ventre":"basventre"}export const PINS=[{r:"tete",p:[0,1.7,.1],n:[0,.3,1],label:"T\xEAte"},{r:"gorge",p:[0,1.49,.05],n:[0,0,1],label:"Gorge"},{r:"poitrine",p:[-.07,1.29,.1],n:[0,0,1],label:"Poitrine"},{r:"ventre",p:[0,1.06,.1],n:[0,0,1],label:"Ventre"},{r:"basventre",p:[0,.89,.095],n:[0,0,1],label:"Bas-ventre"},{r:"dos",p:[0,1.15,-.1],n:[0,0,-1],label:"Dos"},{r:"dos",p:[0,1.49,-.07],n:[0,.2,-1],label:"Nuque"},{r:"dos",p:[0,.98,-.1],n:[0,0,-1],label:"Bas du dos"},{r:"basventre",p:[.11,.9,-.11],n:[.3,0,-1],label:"Hanches"},{r:"jambes",p:[-.08,.04,-.01],n:[0,0,-1],label:"Pieds"},{r:"bras",p:[.24,1.1,0],n:[1,0,.3],label:"Bras"},{r:"jambes",p:[-.1,.42,.04],n:[-.2,0,1],label:"Jambes"}];export function webglAvailable(){try{const r=document.createElement("canvas");return!!(r.getContext("webgl")||r.getContext("experimental-webgl"))}catch{return!1}}export function createBody3D(r,{onPick:o,onReady:l,lite:v=!1,onDemand:p=v}={}){const c=document.createElement("canvas");c.className="holo-canvas",c.setAttribute("role","img"),c.setAttribute("aria-label","Corps humain en 3D. Touche une zone pour voir les probl\xE8mes possibles."),r.append(c);const t=document.createElement("div");t.className="holo-pins",r.append(t);const i=c.getContext("webgl",{premultipliedAlpha:!1,antialias:!1,alpha:!0,powerPreference:"high-performance"});if(!i)return null;const e0=(e,a)=>{const n=i.createShader(e);if(i.shaderSource(n,a),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw new Error(i.getShaderInfoLog(n));return n},b0=h0.replace("i < 110","i < 70").replace("j < 40","j < 22").replace("tt += 0.0095","tt += 0.017").replace("k < 16","k < 5"),y0=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,y0),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW);function t0(e){const a=i.createProgram();if(i.attachShader(a,e0(i.VERTEX_SHADER,k0)),i.attachShader(a,e0(i.FRAGMENT_SHADER,e)),i.linkProgram(a),!i.getProgramParameter(a,i.LINK_STATUS))throw new Error("link");const n=y=>i.getUniformLocation(a,y);return{prog:a,loc:i.getAttribLocation(a,"p"),u:{res:n("uRes"),time:n("uTime"),ro:n("uRo"),ta:n("uTa"),sel:n("uSel"),hover:n("uHover"),mode:n("uMode"),fem:n("uFem"),c1:n("uC1"),c2:n("uC2")}}}let O,U;try{O=t0(b0),U=v?O:t0(h0)}catch(e){return console.warn(e),c.remove(),t.remove(),null}let s0=null,w=null;const K=e=>{s0!==e&&(s0=e,w=e.u,i.useProgram(e.prog),i.enableVertexAttribArray(e.loc),i.vertexAttribPointer(e.loc,2,i.FLOAT,!1,0,0))};K(p?O:U);const n0=(e,a)=>(e=(e||"").trim().replace("#",""),e.length!==6?a:[0,2,4].map(n=>parseInt(e.slice(n,n+2),16)/255)),o0=getComputedStyle(document.documentElement);let g0=n0(o0.getPropertyValue("--holo1"),[.36,.91,1]),x0=n0(o0.getPropertyValue("--holo2"),[.64,.55,1]);const q=matchMedia("(max-width: 700px)").matches,T=q?{dist:4.9,ty:.95}:{dist:4.2,ty:.98},D=v?q?.6:.75:q?.85:1,s={tx:0,yaw:.35,pitch:.08,dist:T.dist,ty:T.ty,auto:!0,sel:0,hover:0,scale:v?q?.5:.65:q?.7:.85,vYaw:0,mode:1,fem:0};let N=0,$=0,M=!0,g=0,E0=performance.now(),G=0,P0=0;const F=[];function _(){const e=r.getBoundingClientRect(),a=Math.min(window.devicePixelRatio||1,2.5),n=Math.max(a*s.scale,.7);N=Math.max(2,Math.round(e.width*n)),$=Math.max(2,Math.round(e.height*n)),c.width=N,c.height=$,c.style.width=e.width+"px",c.style.height=e.height+"px",i.viewport(0,0,N,$)}const a0=new ResizeObserver(()=>{_(),p&&(s.dirty=!0,S=!1,M&&!g&&(g=requestAnimationFrame(P)))});a0.observe(r),_();const i0=()=>{const e=Math.cos(s.pitch),a=Math.cos(s.yaw)*s.tx,n=-Math.sin(s.yaw)*s.tx;return{ro:[a+Math.sin(s.yaw)*e*s.dist,s.ty+Math.sin(s.pitch)*s.dist,n+Math.cos(s.yaw)*e*s.dist],ta:[a,s.ty,n]}};function r0(){const{ro:e,ta:a}=i0();let n=[a[0]-e[0],a[1]-e[1],a[2]-e[2]];const y=L(...n);n=n.map(u=>u/y);let m=[-n[2],0,n[0]];const f=L(...m);m=m.map(u=>u/f);const A=[m[1]*n[2]-m[2]*n[1],m[2]*n[0]-m[0]*n[2],m[0]*n[1]-m[1]*n[0]];return{ro:e,ww:n,uu:m,vv:A}}function l0(e,a){const n=c.getBoundingClientRect(),y=(e-n.left-n.width/2)/n.height,m=-(a-n.top-n.height/2)/n.height,{ro:f,ww:A,uu:u,vv:X}=r0();let k=[0,1,2].map(b=>y*u[b]+m*X[b]+1.9*A[b]);const Q=L(...k);k=k.map(b=>b/Q);let I=0;for(let b=0;b<140;b++){const j=f[0]+k[0]*I,z=f[1]+k[1]*I,B=f[2]+k[2]*I,H=F0(j,z,B);if(H<.002)return S0(j,z,B);if(I+=H*.9,I>9)break}return null}const w0=PINS.map(e=>{const a=document.createElement("button");return a.type="button",a.className="pin",a.dataset.r=e.r,a.setAttribute("aria-label",e.label),a.innerHTML=`<span class="pin-line"></span><span class="pin-dot"></span><span class="pin-label">${e.label}</span>`,a.addEventListener("click",n=>{n.stopPropagation(),J(e.r),o?.(e.r)}),t.append(a),a});function q0(){const e=r.getBoundingClientRect(),{ro:a,ww:n,uu:y,vv:m}=r0();PINS.forEach((f,A)=>{const u=[f.p[0]-a[0],f.p[1]-a[1],f.p[2]-a[2]],X=u[0]*n[0]+u[1]*n[1]+u[2]*n[2],k=(u[0]*y[0]+u[1]*y[1]+u[2]*y[2])/X*1.9,Q=(u[0]*m[0]+u[1]*m[1]+u[2]*m[2])/X*1.9,I=-(f.n[0]*n[0]+f.n[1]*n[1]+f.n[2]*n[2]),b=w0[A];b.style.transform=`translate(${e.width/2+k*e.height}px, ${e.height/2-Q*e.height}px)`;const j=I>.15;b.classList.toggle("hidden",!j),b.classList.toggle("on",R0[s.sel]===f.r),b.tabIndex=j?0:-1;const z=k>.02;b.classList.toggle("right",z);const B=e.width/2+k*e.height,H=e.width*.25,u0=e.width*.75;z?(b.style.setProperty("--lx",`${u0-(B-8)}px`),b.style.setProperty("--len",`${Math.max(0,u0-B)}px`)):(b.style.setProperty("--rx",`${B+8-H}px`),b.style.setProperty("--len",`${Math.max(0,B-H)}px`))})}let x=null;const R=new Map;c.addEventListener("pointerdown",e=>{c.setPointerCapture(e.pointerId),R.set(e.pointerId,{x:e.clientX,y:e.clientY}),x={x:e.clientX,y:e.clientY,moved:0,yaw:s.yaw,pitch:s.pitch,t:performance.now()},s.auto=!1,G=performance.now()}),c.addEventListener("pointermove",e=>{if(R.has(e.pointerId)){const a=R.get(e.pointerId);if(R.set(e.pointerId,{x:e.clientX,y:e.clientY}),R.size===2){const[n,y]=[...R.values()],m=[...R.entries()].find(([A])=>A!==e.pointerId)[1],f=Math.hypot(a.x-m.x,a.y-m.y)/Math.max(1,Math.hypot(n.x-y.x,n.y-y.y));s.dist=Math.min(4.8,Math.max(1.2,s.dist*f)),x&&(x.moved=99);return}}if(x){const a=e.clientX-x.x,n=e.clientY-x.y;x.moved=Math.max(x.moved,Math.hypot(a,n));const y=x.yaw-a*.008;s.vYaw=y-s.yaw,s.yaw=y,s.pitch=Math.min(.7,Math.max(-.35,x.pitch+n*.004))}else if(e.pointerType==="mouse"){const a=l0(e.clientX,e.clientY);s.hover=a?REGION_IDS[a]:0,c.style.cursor=a?"pointer":"grab"}});const c0=e=>{if(R.delete(e.pointerId),x&&x.moved<6&&performance.now()-x.t<500){const a=l0(e.clientX,e.clientY);a&&(J(a),o?.(a))}x=null,G=performance.now()};for(const e of["pointerdown","pointermove","wheel","pointerup"])c.addEventListener(e,()=>V(),{passive:!0});c.addEventListener("pointerup",c0),c.addEventListener("pointercancel",c0),c.addEventListener("pointerleave",()=>{s.hover=0}),c.addEventListener("wheel",e=>{e.preventDefault(),s.dist=Math.min(4.8,Math.max(1.2,s.dist*(1+e.deltaY*.001)))},{passive:!1});const C0=(e,a)=>{const n=Math.round((e-a)/(Math.PI*2));return a+n*Math.PI*2};let C=null;function d0(e){V(),C={from:{yaw:s.yaw,ty:s.ty,dist:s.dist,tx:s.tx},to:{tx:0,...e},t:performance.now()}}function J(e){s.sel=e&&REGION_IDS[e]||0;const a={tete:1.6,gorge:1.48,poitrine:1.27,ventre:1.06,basventre:.92,dos:1.15,bras:1,jambes:.6},n=!!e;d0({yaw:C0(s.yaw,e==="dos"?Math.PI:0),ty:(a[e]??T.ty)-(q&&e?.3:0),dist:n?q?2.6:2.3:T.dist,tx:!q&&e?205/r.getBoundingClientRect().height*(n?2.3:T.dist)/1.9:0}),s.auto=!1,G=performance.now()}let p0=0,v0="",Y=0,S=!1;const m0=q?.4:.55,M0=v?q?.62:.8:q?.72:.9;p&&(s.scale=m0,s.dirty=!0);function V(){p&&(Y=0,S&&(S=!1,s.scale=m0,_()),M&&!g&&(g=requestAnimationFrame(P)))}function P(e){if(g=0,!!M){if(p){if(!(C||x||Math.abs(s.vYaw)>5e-4||s.dirty)){Y||(Y=e),e-Y>220&&!S&&(S=!0,s.scale=M0,_(),K(U),W(e),K(O)),S||(g=requestAnimationFrame(P));return}if(Y=0,s.dirty=!1,g=requestAnimationFrame(P),e-p0<33)return;W(e);return}g=requestAnimationFrame(P),W(e)}}function W(e){p0=e;const a=(e-E0)/1e3;if(C){const f=Math.max(0,Math.min(1,(e-C.t)/(C.dur||1e3))),A=1-Math.pow(1-f,3);for(const u of Object.keys(C.to))s[u]=C.from[u]+(C.to[u]-C.from[u])*A;f>=1&&(C=null)}else x||(Math.abs(s.vYaw)>5e-4&&(s.yaw+=s.vYaw,s.vYaw*=.93),!p&&!s.auto&&e-G>6e3&&!s.sel&&(s.auto=!0),s.auto&&!p&&(s.yaw+=.003));const{ro:n,ta:y}=i0();i.uniform2f(w.res,N,$),i.uniform1f(w.time,v?0:a),i.uniform3f(w.ro,...n),i.uniform3f(w.ta,...y),i.uniform1f(w.sel,s.sel),i.uniform1f(w.hover,s.hover),i.uniform1f(w.mode,s.mode),i.uniform1f(w.fem,s.fem),i.uniform3f(w.c1,...g0),i.uniform3f(w.c2,...x0),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLES,0,3);const m=`${s.yaw.toFixed(3)}|${s.pitch.toFixed(3)}|${s.dist.toFixed(3)}|${s.ty.toFixed(3)}|${s.tx.toFixed(3)}|${s.sel}`;for(m!==v0&&(q0(),v0=m),F.push(e);F.length&&e-F[0]>1500;)F.shift();if(!p&&F.length>12&&a>2){const f=F.length/1.5;v&&f>28&&s.scale>=D,f<(v?22:26)&&s.scale>.35?(s.scale=Math.max(.35,s.scale-.1),_(),F.length=0):f>55&&s.scale<D&&(s.scale=Math.min(D,s.scale+.05),_(),F.length=0)}}if(p){const e=s.yaw;s.yaw=e-1.6,C={from:{yaw:s.yaw,ty:s.ty,dist:s.dist+.8,tx:0},to:{yaw:e,ty:s.ty,dist:s.dist,tx:0},t:performance.now()+150,dur:1700}}g=requestAnimationFrame(P),requestAnimationFrame(()=>l?.());const f0=()=>{document.hidden?(M=!1,cancelAnimationFrame(g),g=0):M||(M=!0,S=!1,g=requestAnimationFrame(P))};return document.addEventListener("visibilitychange",f0),{select:J,setVisible(e){e?!M&&!document.hidden&&(M=!0,S=!1,g=requestAnimationFrame(P)):(M=!1,cancelAnimationFrame(g),g=0)},_st:s,setSex(e){Z=e==="f"?1:0,s.fem=Z,s.dirty=!0,V()},setMode(e){s.mode=e,s.dirty=!0,V()},reset(){s.sel=0,s.dirty=!0,d0({yaw:s.yaw,ty:T.ty,dist:T.dist}),s.auto=!0},destroy(){M=!1,cancelAnimationFrame(g),a0.disconnect(),document.removeEventListener("visibilitychange",f0),i.getExtension("WEBGL_lose_context")?.loseContext(),c.remove(),t.remove()}}}

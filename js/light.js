// ひとつの太陽と月から、空、地面、水面の光を決める。
const daylight = (() => {
  const wash = landscape.wash;
  let sun, moon, direct, dusk, silver, clear, low;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  function update(s, m, lit) {
    sun = s; moon = m;
    clear = 1 - .88 * Math.max(rainNow(), overcastK());
    low = ss(22, 148, ph);
    dusk = ss(40, 108, ph) * (1 - ss(145, 206, ph)) * clear;
    direct = (1 - ss(119, 172, ph)) * clear;
    silver = m.t * lit * clear * ss(170, 235, ph);
  }

  function sky() {
    g.save();
    if (dusk > .001) {
      g.globalAlpha = dusk;
      const air = g.createLinearGradient(0, 0, 0, H*.63);
      air.addColorStop(0, '#293a8360');
      air.addColorStop(.36, '#cc72a057');
      air.addColorStop(.64, '#ff966772');
      air.addColorStop(1, '#ffcb718c');
      g.fillStyle = air; g.fillRect(0, 0, W, H);
      wash(g, sun.x, sun.y, W*.65, H*.45, '#ffb058dc');
      wash(g, sun.x, sun.y, 215*S, 145*S, '#fff4acdf');
      // 薄い絹雲。日没後は上の雲にだけ残照が残る。
      for (let i = 0; i < 17; i++) {
        const x = (hh(i+60)*1.6 + (still.matches ? 0 : now*.0013)) % 1.6 - .3;
        const y = .18 + hh(i+78)*.34;
        g.globalAlpha = dusk * (.18 + hh(i+54)*.33) * Math.min(1, (x+.3)*6, (1.3-x)*6);
        wash(g, x*W, y*H, (110+hh(i)*230)*S, (3+hh(i+89)*15)*S, '#ffd5a6');
      }
    }
    if (silver > .002) {
      g.globalAlpha = silver;
      wash(g, moon.x, moon.y, W*.56, H*.58, '#709ed951');
      wash(g, moon.x, H*.59, W*.64, H*.2, '#7286d54a');
    }
    g.restore();
  }

  function sunlight() {
    // 低い太陽ほど下側に橙を残し、明るい空にも輪郭を残す。
    if (!sun.on || dusk < .005) return;
    const r = 36*S;
    g.save();
    g.globalAlpha = dusk*(1-ss(146,175,ph));
    wash(g,sun.x,sun.y,2.4*r,2.4*r,'#fff7b491');
    const disc = g.createLinearGradient(0,sun.y-r,0,sun.y+r);
    disc.addColorStop(0,'#ffffe6'); disc.addColorStop(1,'#ffe393');
    circ(sun.x,sun.y,r,disc);
    g.restore();
  }

  function pathOnWater() {
    const amount = sun.on ? direct * (.2 + low*.8) : silver;
    if (amount < .005) return;
    const x = sun.on ? sun.x : moon.x;
    const time = still.matches ? 0 : now;
    g.save();
    g.globalAlpha = amount*.68;
    wash(g,x,L.hz+.045*H,110*S,.12*H,sun.on ? '#ffdb81' : '#b2dfff');
    g.fillStyle = sun.on ? '#fff9ce' : '#e4f2ff';
    for (let i=0; i<96; i++) {
      const t=hh(i+12), p=hh(i+92)*6.28;
      const wind = breeze.at(x,.3*t);
      const glint=.5+.5*Math.sin(time*2.5+p+t*15+wind*2);
      const drift=(hh(i+201)+hh(i+53)-1)*(23+85*t)+Math.sin(time+p)*6 + wind*t*14;
      g.globalAlpha=amount*(1-t*.46)*(.2+glint*.78);
      g.fillRect(x+(drift-6)*S,L.hz+H*.135*t,(5+19*t)*S*(.35+glint),(.9+t)*S);
    }
    g.restore();
  }

  // 夕方の長い影。輪郭を一度だけぼかし、投影する角度だけ毎フレーム変える。
  const shapes = new Map();
  function silhouette(kind) {
    if (shapes.has(kind)) return shapes.get(kind);
    const tree = kind === 'tree' || kind === 'bare';
    const tile = document.createElement('canvas');
    tile.width = tree ? 430 : 110; tile.height = tree ? 390 : 112;
    const c = tile.getContext('2d');
    c.translate(tile.width/2, tile.height-12);
    c.fillStyle = c.strokeStyle = '#152039';
    c.filter = tree ? 'blur(4px)' : 'blur(2px)';
    c.lineCap = 'round';
    const oval = (x,y,w,h) => { c.beginPath(); c.ellipse(x,y,w,h,0,0,7); c.fill(); };
    const branch = (x,y,u,v,w) => { c.lineWidth=w; c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); c.stroke(); };
    if (tree) {
      branch(0,0,0,-184,22);
      branch(0,-142,-104,-177,9);
      if (kind === 'tree') {
        for (const [x,y,r] of BLOBS) oval(x,y,r,r);
        c.globalCompositeOperation='destination-out';
        for (let i=0;i<75;i++) oval(hh(i)*310-155,-120-hh(i+89)*190,2+hh(i+400)*8,5);
      } else {
        for (let i=0;i<9;i++) {
          const x = (i-4)*32, y = -325 + Math.abs(x)*.78;
          branch(0,-133-i*6,x*.62,y+55,6);
          branch(x*.62,y+55,x,y,3);
          branch(x*.62,y+55,x*.62-30,y+8,3);
        }
      }
    } else if (kind === 'dog') {
      oval(0,-11,16,13); oval(-7,-28,10,11); oval(15,-14,6,7);
    } else {
      oval(10,-5,23,6); oval(0,-28,14,24); oval(-2,-64,13,14);
    }
    shapes.set(kind,tile);
    return tile;
  }

  function cast(kind, x, y, size = 1) {
    const tree = kind === 'tree' || kind === 'bare';
    if (place === 'mori' && !tree) return;
    const tile = silhouette(kind), k = S * size;
    g.save();
    if (place === 'engawa' && !tree) {
      g.beginPath(); g.rect(0,y-5*S,W,12*S); g.clip();
    }
    const project = (source, strength, length) => {
      if (strength < .005) return;
      const dx = clamp((x-source.x)/(W*.39),-1,1);
      const shift = tree ? breeze.at(x,.34)*.017 : 0;
      g.save();
      g.globalAlpha = strength;
      g.translate(x,y);
      g.transform(k*.93,0,-k*(dx*length+shift),-k*(.11+length*.22),0,0);
      g.drawImage(tile,-tile.width/2,12-tile.height);
      g.restore();
    };
    project(sun,direct*(tree ? .21 : .29),.38 + low*1.14);
    project(moon,silver*.17,.59);
    g.restore();
  }

  function ground(x,y) {
    g.save();
    if (dusk > .002) {
      g.globalAlpha = dusk;
      wash(g,sun.x,y,W*.83,H*.38,'#ffac5049');
    }
    if (silver > .002) {
      g.globalAlpha = silver;
      wash(g,moon.x,y,W*.57,H*.33,'#94b7ff4b');
      wash(g,x,y,175*S,58*S,'#9bbcff20');
    }
    g.restore();
  }

  // 襟や髪にだけ光がかかるよう、人物の輪郭に沿って描く。
  function rim(radius, y, ry) {
    const room = place === 'engawa' ? akariGlow : 0;
    const intensity = Math.max(dusk*direct, silver*.75, room*.88);
    if (intensity < .01) return;
    const right = room > .1 || (silver > direct && moon.x > L.px);
    g.save();
    g.globalAlpha = intensity;
    g.strokeStyle = room > .1 ? '#ffcc79' : silver > direct ? '#b9dcff' : '#ffedac';
    g.lineWidth = 1.55*S; g.lineCap = 'round';
    g.beginPath(); g.ellipse(0,y*S,radius*S,ry*S,0,right ? -1.44 : 3.06,right ? -.09 : 4.56); g.stroke();
    g.restore();
  }

  function room(x,y,w,h) {
    g.save();
    g.beginPath(); g.rect(x,y,w,h); g.clip();
    g.globalAlpha = akariGlow;
    g.fillStyle = '#ff985075'; g.fillRect(x,y,w,h);
    const cx = x + w*.34;
    wash(g,cx,y+h*.66,w*.81,h*.92,'#ffb347');
    wash(g,cx,y+h*.68,Math.min(w*.64,245*S),h*.56,'#fff0b4');
    g.restore();
  }
  function veranda() {
    if (akariGlow < .005) return;
    const {x0,fy,tx,gy} = L;
    g.save();g.globalAlpha=akariGlow;
    wash(g,x0+123*S,fy-24*S,315*S,120*S,'#ffb54d41');
    wash(g,x0+34*S,fy+73*S,239*S,54*S,'#ffa8544a');
    const lantern = x0 - 175*S;
    if (lantern > tx+60*S) {
      wash(g,lantern,gy-5*S,58*S,61*S,'#ffab4080');
      wash(g,lantern,gy+45*S,86*S,19*S,'#ffb65a5c');
    }
    g.restore();
  }

  function shafts(a) {
    g.save();
    for (let i=0;i<8;i++) {
      const u = .035 + hh(i+8)*.76;
      const x = W*u + breeze.at(W*u,.3)*12*S, width = (12+hh(i)*43)*S;
      const dx = (u-.26)*H*.35 + H*.19;
      g.save();
      g.transform(1,0,dx/H,1,x,0);
      const gr = g.createLinearGradient(-width,0,width,0);
      gr.addColorStop(0,'#fff5c400'); gr.addColorStop(.46,'#fff2b9'); gr.addColorStop(1,'#fff5c400');
      g.fillStyle=gr; g.globalAlpha=a*(.085+hh(i+53)*.08); g.fillRect(-width,0,width*2,H);
      g.restore();
      g.globalAlpha=a*.34;
      wash(g,x+dx*.87,H*.87,width*1.36,15*S,'#fff3ac');
    }
    // 透ける光の中を、ほんの少しだけ漂う塵。
    const t = still.matches ? 0 : now;
    for (let i=0; i<38; i++) {
      const u = hh(i+107), v = (hh(i+61)+t*.014)%1;
      const x = u*W + Math.sin(t*.38+i)*10*S;
      g.globalAlpha = a*Math.sin(v*Math.PI)*(.4+.3*Math.sin(t*1.3+i));
      circ(x,(.91-v*.54)*H,(.72+hh(i+94)*1.4)*S,'#fffdd7');
    }
    g.restore();
  }
  return {update,sky,sunlight,pathOnWater,moonlight: () => silver,cast,ground,rim,room,veranda,shafts};
})();

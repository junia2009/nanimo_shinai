// 絵本の色を残し、細部にだけ光と陰を足す。乱数はゲームの進行とは独立。
const landscape = (() => {
  const tau = Math.PI * 2;
  const cache = new Map();
  function layer(key, w, h, paint) {
    if (!cache.has(key)) {
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      paint(canvas.getContext('2d'));
      cache.set(key, canvas);
    }
    return cache.get(key);
  }
  function oval(c, x, y, rx, ry, rot = 0) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, tau); c.fill();
  }
  function wash(c, x, y, rx, ry, color) {
    c.save(); c.translate(x,y); c.scale(rx,ry);
    const f = c.createRadialGradient(0,0,0,0,0,1);
    f.addColorStop(0,color); f.addColorStop(1,color.slice(0,7)+'00');
    c.fillStyle = f; c.fillRect(-1,-1,2,2); c.restore();
  }
  const light = () => (1 - ss(105,195,ph)) * (1 - .83 * Math.max(rainNow(), overcastK()));
  function air(sun) {
    const a = light();
    if (a < .01) return;
    g.save(); g.globalAlpha = a;
    const sky = g.createLinearGradient(0,0,0,H*.61);
    sky.addColorStop(0,'#164b922e'); sky.addColorStop(.51,'#ffefcc0a'); sky.addColorStop(1,'#ffedc981');
    g.fillStyle = sky; g.fillRect(0,0,W,H);
    wash(g,sun.x,sun.y,410*S,350*S,'#fff9dca3');
    g.restore();
  }
  // 雲の形は３種類。輪郭と下面の青い陰を別々に描く。
  function cloud(x,y,r,col,gray,wet,night,index) {
    const n = index % 3;
    const puff = layer('cloud'+n,480,210,c => {
      c.fillStyle = 'white'; oval(c,240,147,180,19);
      for (let i=0;i<105;i++) {
        const u = hh(i+90*n)*2-1, z = 1-u*u;
        const h = z*(.48+.32*Math.cos(6*u+n*3)+.16*Math.sin(13*u));
        const size = 7+hh(250+i)*26*(.25+z);
        const cy=154-h*110*hh(i+800)-size*.45;
        oval(c,240+u*193,cy,size*1.25,size);
        c.fillRect(240+u*193-size*.8,cy,size*1.6,154-cy);
      }
      for (let i=0;i<65;i++) {
        const u = hh(i+310)*2-1;
        oval(c,240+u*216,152+6*Math.sin(6*u)+hh(i+90)*11,8+hh(i+200)*20,2+hh(i+100)*10);
      }
    });
    const shade = col+gray+Math.round(wet*30);
    const tile = layer('tint'+n,480,210,()=>{});
    if(tile.shade !== shade) {
      tile.shade = shade;
      const c = tile.getContext('2d');
      c.globalCompositeOperation = 'copy'; c.drawImage(puff,0,0);
      c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0,0,480,210);
      c.globalCompositeOperation = 'source-atop';
      c.globalAlpha = wet; c.fillStyle = gray; c.fillRect(0,0,480,210); c.globalAlpha = 1;
      const grad = c.createLinearGradient(0,55,0,174);
      grad.addColorStop(0,'#fffde93b'); grad.addColorStop(.56,'#fffcea03'); grad.addColorStop(1,'#36558550');
      c.fillStyle = grad; c.fillRect(0,0,480,210);
    }
    g.save(); g.globalAlpha = .9-night*.53;
    g.drawImage(tile,x-3*r,y-1.85*r,6*r,2.625*r); g.restore();
  }
  function bark(x,y,s,width=44*s,height=198*s) {
    g.save(); g.clip();
    const grain = layer('wood',90,400,c=>{
      const gr = c.createLinearGradient(15,0,80,0);
      gr.addColorStop(0,'#ffd48c80');gr.addColorStop(.46,'#ffcb7408');gr.addColorStop(.85,'#180f2488');
      c.fillStyle = gr;c.fillRect(0,0,90,400);
      for(let i=0;i<125;i++){
        const u=hh(i)*90,v=hh(300+i)*470-90;
        c.strokeStyle=i%3?'#25132848':'#f8c18c44'; c.lineWidth=.5+hh(i+42)*2;
        c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(u+hh(i+450)*16-8,v+38,u,v+hh(i+86)*126);c.stroke();
      }
    });
    g.globalAlpha=.45+.55*light(); g.drawImage(grain,x-width/2,y-height+3*s,width,height);g.restore();
  }
  // 葉の塊を境界の小さな房と木漏れ日に分ける。時間で変わる色は元のパレットから。
  function crown(x,y,s,base,bright,night,slot=0) {
    const silhouette = layer('leaves',800,540,c=>{
      c.scale(2,2);c.translate(200,360);c.fillStyle='#fff';
      for(const [bx,by,r] of BLOBS){
        oval(c,bx,by,r*.9,r*.9);
        for(let j=0;j<94;j++){
          const i=j+bx*7, a=tau*j/94, d=r*(.78+hh(i)*.24), k=3+hh(i+249)*11;
          oval(c,bx+Math.cos(a)*d,by+Math.sin(a)*d,k*1.2,k);
        }
      }
    });
    const texture=layer('canopy',800,540,c=>{
      c.scale(2,2);c.translate(200,360);
      for(const [bx,by,r] of BLOBS){
        wash(c,bx+6,by+19,r*1.2,r,'#27173255');
        wash(c,bx-19,by-r*.49,r*.99,r*.81,'#fff9ce72');
        for(let j=0;j<170;j++){
          const i=bx*19+j, a=tau*hh(i), d=Math.sqrt(hh(i+432))*r*1.1;
          const u=Math.cos(a)*d,v=Math.sin(a)*d;
          c.fillStyle=(v+u*.45)/r+hh(i+211)*1.45<.58?'#fff6d740':'#37233e24';
          const size=hh(i+910)*4+1;
          for(let z=0;z<4;z++)oval(c,bx+u+hh(i+z)*10-5,by+v+hh(i-z)*10-5,size,size*.61,hh(i+z+2)*3);
        }
      }
      c.setTransform(1,0,0,1,0,0); c.globalCompositeOperation='destination-in';c.drawImage(silhouette,0,0);
    });
    const tile=layer('crown'+slot,800,540,()=>{});
    if(tile.shade !== base+bright) {
      tile.shade = base+bright;
      const c=tile.getContext('2d');
      c.globalCompositeOperation='copy';c.drawImage(silhouette,0,0);
      c.globalCompositeOperation='source-in';
      const grad=c.createLinearGradient(350,82,425,462);
      grad.addColorStop(0,bright);grad.addColorStop(.8,base);
      c.fillStyle=grad;c.fillRect(0,0,800,540);
    }
    g.save();g.translate(x,y);g.scale(s,s);
    g.drawImage(tile,-200,-360,400,270);
    // 細かい葉は太い枝より少し早く動く。
    const flutter = breeze.at(x,.13) - breeze.at(x,.34);
    g.globalAlpha=.70-.62*night;
    g.drawImage(texture,-200+flutter*3,-360+flutter,400,270);
    g.restore();
  }
  function summerCloud(x,y,alpha,night,col) {
    const mass=layer('tower',356,440,c=>{
      c.translate(178,325);
      c.fillStyle='#ecf2f9';oval(c,0,-95,70,155);
      for(const [u,v,r] of NYUDO) {
        const f=c.createRadialGradient(u-r*.4,v-r*.5,0,u,v,r*1.18);
        f.addColorStop(0,'#fffdf6'); f.addColorStop(.56,'#f4f6fa'); f.addColorStop(1,'#d3e1f1');
        c.fillStyle=f;oval(c,u,v,r,r);
        for(let i=0;i<50;i++){
          const a=tau*i/50, k=(.1+hh(i+v)*.27)*r,d=r*.82;
          oval(c,u+Math.cos(a)*d,v+Math.sin(a)*d,k,k);
        }
      }
    });
    const tile=layer('litTower',356,440,()=>{});
    if(tile.shade!==col) {
      tile.shade=col;
      const c=tile.getContext('2d');
      c.globalCompositeOperation='copy';c.drawImage(mass,0,0);
      c.globalCompositeOperation='multiply';c.fillStyle=col;c.fillRect(0,0,356,440);
      c.globalCompositeOperation='destination-in';c.drawImage(mass,0,0);
    }
    g.save();g.globalAlpha=alpha*(1-night*.48);g.drawImage(tile,x-178*S,y-325*S,356*S,440*S);g.restore();
  }
  function ground(night) {
    const snow=season==='fuyu', sand=place==='umibe', meadow=place==='oka';
    const key=[W,H,place,season].join('/');
    if (cache.get('groundKey')!==key) {cache.delete('ground');cache.set('groundKey',key);}
    const top=.58*H, scale=Math.min(1.5,1800/W,1100/H);
    const tile=layer('ground',Math.ceil(W*scale),Math.ceil((H-top)*scale),c=>{
      c.scale(scale,scale);c.translate(0,-top);
      const base=x=>meadow?hill(x):sand?H*.74:place==='mori'?L.back+4*S:L.gy;
      for(let i=0;i<110;i++) {
        const x=hh(i)*W, y=lerp(base(x)+15*S,H,hh(i+500));
        wash(c,x,y,(40+hh(i+6)*190)*S,(8+hh(i+21)*40)*S,i%2?'#20305215':'#fff6c72b');
      }
      const count=Math.min(6700,W*4);
      for(let i=0;i<count;i++) {
        const x=hh(i)*W,t=hh(i+8100)**1.7,y=lerp(base(x),H+6,t);
        const h=(.4+1.7*t)*S*(.28+hh(i+3300));
        c.fillStyle=i%3===0?'#fff7cb72':i%3===1?'#16313442':'#ffed944d';
        if(snow||sand){oval(c,x,y,h*1.6,h*.58);continue;}
        const len=h*(2+hh(i+820)*8);
        c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+h,y-len*.42,x+len*(hh(i+115)*1.5-.65),y-len);
        c.lineTo(x+h*1.6,y);c.fill();
        if(i%41===0&&meadow&&season!=='aki') {c.fillStyle=i%2?'#ffec9e':'#fffdf7';oval(c,x,y-len,h*1.5,h);}
      }
    });
    g.save();g.globalAlpha=(snow ? .39 : sand ? .54 : .86)*(1-night*.86);g.drawImage(tile,0,top,W,H-top);g.restore();
  }
  function reflection(sun,moon,night) {
    g.save();
    const water=layer('water',960,176,c=>{
      for(let i=0;i<1560;i++) {
        const y=hh(i)*176, x=hh(i+10000)*960, d=.2+y/150;
        c.fillStyle=i%3?'#15457936':'#fff6cd63';
        for(const dx of [-960,0,960]) oval(c,x+dx,y,(2+hh(i+31)*19)*d,.3+d*.85);
      }
    });
    const w=820*S;
    for(let j=0;j<2;j++){
      g.globalAlpha=(j ? .45 : .76)*(1-night*.75);
      for(let x=-w+(now*(j?5:-4)*S%w);x<W;x+=w) g.drawImage(water,x,L.hz,w,H*(j ? .19 : .14));
    }
    const x=sun.on?sun.x:moon.x;
    g.globalAlpha=sun.on?light()*.6:moon.t*.32;
    wash(g,x,L.hz+H*.047,100*S,H*.12,sun.on?'#fff1b6':'#cfdeff');
    for(let i=0;i<120;i++){
      const t=hh(i+5),u=(hh(i+521)+hh(i+211)-1)*(35+90*t);
      const f=.5+.5*Math.sin(now*2.2+i);
      g.fillStyle="#fff9df";
      oval(g,x+u*S,L.hz+t*H*.125,(2+10*t)*S*f,S*f);
    }
    g.restore();
  }
  // 山肌は縦に折れた稜線を重ね、谷に行くほど霞ませる。
  function ridges(night) {
    const tile=layer('ridges',1440,280,c=>{
      for(let i=0;i<80;i++) {
        const x=hh(i)*1540-50;
        const slope=40+hh(i+70)*145;
        c.beginPath();c.moveTo(x,-20);
        for(let j=0;j<=40;j++) {
          const t=j/40;
          c.lineTo(x+slope*t+7*Math.sin(t*10+i)+hh(i*40+j)*6,t*280);
        }
        c.lineTo(x+slope+hh(i+18)*140,280);
        c.fillStyle=i%3?'#224c7311':'#fff6db25';c.fill();
      }
      const haze=c.createLinearGradient(0,0,0,270);
      haze.addColorStop(0,'#fff8dc00');haze.addColorStop(1,'#fff8dcce');
      c.fillStyle=haze;c.fillRect(0,0,1440,280);
    });
    g.save();g.globalAlpha=.46*(1-night);g.drawImage(tile,0,H*.39,W,H*.29);g.restore();
  }
  function shoji(x,y,bottom) {
    g.save();g.beginPath();g.rect(x,y,W-x,bottom-y);g.clip();
    const shade=g.createLinearGradient(x,y,x+100*S,bottom);
    shade.addColorStop(0,'#1d233577');shade.addColorStop(.44,'#41425537');shade.addColorStop(.48,'#fcbe5809');shade.addColorStop(1,'#ffd8844d');
    g.fillStyle=shade;g.fillRect(x,y,W-x,bottom-y);
    g.globalAlpha=light()*.24;
    const foliage=layer('shade',440,380,c=>{
      c.fillStyle='#293344';c.filter='blur(4px)';
      for(let j=0;j<12;j++){
        const u=hh(j)*355,v=hh(j+22)*350;
        for(let i=0;i<20;i++)oval(c,u+hh(j*31+i)*87,v+hh(j*43+i)*76,4+hh(i)*11,5,i);
      }
    });
    g.drawImage(foliage,x-110*S+breeze.at(L.tx,.34)*11*S,bottom-355*S,440*S,380*S);g.restore();
  }
  return {air,ridges,cloud,summerCloud,bark,crown,ground,reflection,shoji,light,wash};
})();

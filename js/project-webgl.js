/* V29: texturas completas, validação de renderização e fallback de profundidade Canvas 2D. */
(() => {
  'use strict';
  const vertex=`attribute vec2 aPosition; varying vec2 vUv;
    void main(){vUv=aPosition*.5+.5;gl_Position=vec4(aPosition,0.,1.);}`;
  const fragment=`precision mediump float;
    varying vec2 vUv; uniform sampler2D uImage,uDepth;
    uniform vec2 uFit,uOffset,uPointer,uResolution;
    uniform float uHover,uRipple,uTime,uKick,uIntensity,uUseDepth;
    vec4 sampleImage(vec2 uv){
      if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return vec4(0.);
      return texture2D(uImage,uv);
    }
    float sampleDepth(vec2 uv, vec3 color, float envelope){
      float fallbackDepth=.25+.45*dot(color,vec3(.299,.587,.114))+.3*envelope;
      vec4 depthTex=texture2D(uDepth,clamp(uv,0.,1.));
      float mapped=smoothstep(.18,.95,depthTex.r);
      return mix(fallbackDepth,mapped,uUseDepth);
    }
    void main(){
      vec2 p=vUv; vec2 focus=.5+uPointer*.32;
      float d=length((p-focus)*vec2(1.,.8));
      float envelope=exp(-d*d*4.5);
      vec2 q=(p-.5)/(1.+uHover*.055*uIntensity)+.5;
      vec2 base=(q-uOffset)/uFit;
      vec3 color=sampleImage(base).rgb;
      float depth=sampleDepth(base,color,envelope);
      q-=uPointer*mix(.008+.018*depth,.006+.026*depth,uUseDepth)*uHover*uIntensity;
      float wave=sin(p.y*17.+uTime*3.)*sin(p.x*3.14159);
      q.x+=wave*uRipple*.012*uIntensity;
      q.y+=sin(p.x*8.+uTime*2.)*uRipple*.004*uIntensity;
      q.x+=sin(floor(p.y*26.)*21.1+uTime*12.)*uKick*.008*uIntensity;
      vec2 uv=(q-uOffset)/uFit;
      vec4 center=sampleImage(uv);
      if(center.a<.01){gl_FragColor=vec4(0.);return;}
      float blurBase=pow(clamp(d,0.,1.),2.)*uHover*1.8*uIntensity;
      float blur=blurBase*mix(1.,1.35-depth*.55,uUseDepth);
      vec2 px=blur/(uResolution*uFit);
      vec4 c=center*.60;
      c+=sampleImage(clamp(uv+vec2(px.x,0.),0.,1.))*.10;
      c+=sampleImage(clamp(uv-vec2(px.x,0.),0.,1.))*.10;
      c+=sampleImage(clamp(uv+vec2(0.,px.y),0.,1.))*.10;
      c+=sampleImage(clamp(uv-vec2(0.,px.y),0.,1.))*.10;
      float shift=uKick*.0018*uIntensity;
      c.r=mix(c.r,sampleImage(clamp(uv+vec2(shift,0.),0.,1.)).r,uKick*.6);
      c.b=mix(c.b,sampleImage(clamp(uv-vec2(shift,0.),0.,1.)).b,uKick*.6);
      gl_FragColor=c;
    }`;
  function compile(gl,type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const log=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(log);}return s;}
  function createGLSurface(cover){
    const image=cover.querySelector(':scope > img');if(!image)return null;
    const canvas=document.createElement('canvas');canvas.className='project-gl';canvas.setAttribute('aria-hidden','true');
    const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'low-power'});
    if(!gl)return null;
    let program,imageTexture,depthTexture,buffer,ready=false,disposed=false,vs,fs;
    const uniforms={};
    const state={x:0,y:0,vx:0,vy:0,tx:0,ty:0,h:0,th:0,r:0,k:0};
    const isPodcast=cover.classList.contains('cover-podcast');
    const depthSrc=image.dataset.depthSrc||cover.dataset.depthSrc||(isPodcast?'assets/project-podcast-depth.png':'');
    let depthImage=null,depthReady=false,imageReady=false,verified=false,useDepth=0;
    const intensity=cover.classList.contains('cover-darwin') ? .38 : cover.classList.contains('cover-podcast') ? .72 : 1;
    function fallback(){ready=false;verified=false;cover.classList.remove('has-project-gl');canvas.hidden=true;}
    try{
      vs=compile(gl,gl.VERTEX_SHADER,vertex);fs=compile(gl,gl.FRAGMENT_SHADER,fragment);program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
      const pos=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
      ['uImage','uDepth','uFit','uOffset','uPointer','uResolution','uHover','uRipple','uTime','uKick','uIntensity','uUseDepth'].forEach(n=>uniforms[n]=gl.getUniformLocation(program,n));
      function setupTexture(unit){ const tex=gl.createTexture(); gl.activeTexture(unit); gl.bindTexture(gl.TEXTURE_2D,tex); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR); return tex; }
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      imageTexture=setupTexture(gl.TEXTURE0);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));
      depthTexture=setupTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128,255]));
      gl.uniform1i(uniforms.uImage,0);gl.uniform1i(uniforms.uDepth,1);gl.uniform1f(uniforms.uIntensity,intensity);gl.uniform1f(uniforms.uUseDepth,0);
    }catch(e){console.warn('Project WebGL fallback:',e.message);gl.getExtension('WEBGL_lose_context')?.loseContext();return null;}
    canvas.hidden=true;image.after(canvas);
    function finishReady(){
      if(disposed||!imageReady||!depthReady)return;
      ready=true;verified=false;draw(performance.now());
    }
    function uploadImage(){
      if(disposed||!image.naturalWidth)return;
      try{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,imageTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);if(gl.getError()!==gl.NO_ERROR)throw Error('image texture upload');imageReady=true;finishReady();}
      catch(e){imageReady=false;fallback();console.warn('Project image fallback:',e.message);}
    }
    function uploadDepth(){
      if(disposed)return;
      try{
        gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,depthTexture);
        useDepth=0;
        if(depthImage&&depthImage.naturalWidth){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,depthImage);if(gl.getError()!==gl.NO_ERROR)throw Error('depth texture upload');useDepth=1;}
      }catch(e){useDepth=0;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,depthTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128,255]));}
      depthReady=true;finishReady();
    }
    // CSS object-fit / object-position, inclusive capas que não podem ser cortadas.
    function draw(now){if(!ready||disposed||gl.isContextLost())return false;
      const w=cover.clientWidth,h=cover.clientHeight;if(!w||!h)return false;
      const dpr=Math.min(devicePixelRatio||1,1.5,1600/Math.max(w,h));const cw=Math.max(1,Math.round(w*dpr)),ch=Math.max(1,Math.round(h*dpr));
      if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;verified=false;}
      const style=getComputedStyle(image);const contain=style.objectFit==='contain';let ratio=(contain?Math.min:Math.max)(w/image.naturalWidth,h/image.naturalHeight);
      if(cover.classList.contains('cover-podcast'))ratio*=1.05;
      const fx=image.naturalWidth*ratio/w,fy=image.naturalHeight*ratio/h;
      const parts=style.objectPosition.split(' ');const parse=v=>v?.endsWith('%')?parseFloat(v)/100:.5;
      const ox=(1-fx)*parse(parts[0]),oy=(1-fy)*(1-parse(parts[1]));
      gl.viewport(0,0,cw,ch);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const pos=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,imageTexture);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,depthTexture);
      gl.uniform1i(uniforms.uImage,0);gl.uniform1i(uniforms.uDepth,1);gl.uniform1f(uniforms.uUseDepth,useDepth);
      gl.uniform2f(uniforms.uFit,fx,fy);gl.uniform2f(uniforms.uOffset,ox,oy);gl.uniform2f(uniforms.uResolution,cw,ch);gl.uniform2f(uniforms.uPointer,state.x,state.y);
      gl.uniform1f(uniforms.uHover,state.h);gl.uniform1f(uniforms.uRipple,state.r);gl.uniform1f(uniforms.uTime,now/1000%1000);gl.uniform1f(uniforms.uKick,state.k);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      if(gl.getError()!==gl.NO_ERROR){fallback();return false;}
      if(!verified){
        // A capa só é ocultada após confirmar pixels com cor e alfa no framebuffer.
        const pixels=new Uint8Array(4);let valid=false;
        for(let iy=1;iy<=5&&!valid;iy++)for(let ix=1;ix<=5&&!valid;ix++){
          gl.readPixels(Math.min(cw-1,Math.floor(cw*ix/6)),Math.min(ch-1,Math.floor(ch*iy/6)),1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
          valid=pixels[3]>16&&Math.max(pixels[0],pixels[1],pixels[2])>12;
        }
        if(!valid||gl.getError()!==gl.NO_ERROR){fallback();console.warn('Project WebGL: quadro vazio/preto, usando capa original.');return false;}
        verified=true;
      }
      canvas.hidden=false;cover.classList.add('has-project-gl');return true;
    }
    function step(dt,scroll){
      // Mola amortecida: foco e zoom têm inércia independente do frame rate.
      const k=70,d=13;state.vx+=(state.tx-state.x)*k*dt;state.vy+=(state.ty-state.y)*k*dt;state.vx*=Math.exp(-d*dt);state.vy*=Math.exp(-d*dt);state.x+=state.vx*dt;state.y+=state.vy*dt;
      state.h+=(state.th-state.h)*(1-Math.exp(-dt*7));state.r+=(scroll-state.r)*(1-Math.exp(-dt*9));state.k*=Math.exp(-dt*7);
    }
    function hover(on){state.th=on?1:0;state.k=on?1:.35;if(!on)state.tx=state.ty=0;}
    function pointer(x,y){state.tx=x;state.ty=y;}
    function reset(){Object.keys(state).forEach(k=>state[k]=0);draw(performance.now());}
    function dispose(){disposed=true;fallback();image.removeEventListener('load',uploadImage);if(depthImage)depthImage.src='';gl.deleteTexture(imageTexture);gl.deleteTexture(depthTexture);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);canvas.remove();gl.getExtension('WEBGL_lose_context')?.loseContext();}
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();}); // mantém imagem original se GPU for perdida
    image.addEventListener('load',uploadImage);if(image.complete&&image.naturalWidth)uploadImage();
    if(depthSrc){depthImage=new Image();depthImage.decoding='async';depthImage.addEventListener('load',uploadDepth,{once:true});depthImage.addEventListener('error',()=>{depthImage=null;uploadDepth();},{once:true});depthImage.src=depthSrc;}else uploadDepth();
    return {draw,step,hover,pointer,reset,dispose,get ready(){return ready&&!disposed;}};
  }
  // Alternativa para navegadores sem WebGL: mapa real, deslocamento por pixel em resolução limitada.
  function createDepth2D(cover){
    const img=cover.querySelector(':scope > img'),src=img?.dataset.depthSrc||cover.dataset.depthSrc;
    if(!img||!src)return null;
    const canvas=document.createElement('canvas');canvas.className='project-gl';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');
    const ctx=canvas.getContext('2d');if(!ctx)return null;
    img.after(canvas);const depth=new Image();depth.decoding='async';
    let disposed=false,ready=false,failed=false,w=0,h=0,rgba,depths,out,last=0;
    let x=0,y=0,tx=0,ty=0,hover=0,target=0,dirty=true;
    function hide(){canvas.hidden=true;cover.classList.remove('has-project-gl');}
    function load(){if(disposed||failed||!img.naturalWidth||!depth.naturalWidth)return;ready=true;dirty=true;}
    img.addEventListener('load',load);depth.addEventListener('load',load);depth.addEventListener('error',()=>{failed=true;ready=false;hide();});depth.src=src;load();
    function prepare(){
      const cw=cover.clientWidth,ch=cover.clientHeight;if(!cw||!ch)return false;
      const scale=Math.min(1,480/Math.max(cw,ch)),nw=Math.max(1,Math.round(cw*scale)),nh=Math.max(1,Math.round(ch*scale));
      if(nw===w&&nh===h&&rgba)return true;
      w=nw;h=nh;canvas.width=w;canvas.height=h;
      const a=document.createElement('canvas');a.width=w;a.height=h;const ac=a.getContext('2d',{willReadFrequently:true});
      const b=document.createElement('canvas');b.width=w;b.height=h;const bc=b.getContext('2d',{willReadFrequently:true});
      const style=getComputedStyle(img),r=(style.objectFit==='contain'?Math.min:Math.max)(w/img.naturalWidth,h/img.naturalHeight)*1.05;
      const dw=img.naturalWidth*r,dh=img.naturalHeight*r,ox=(w-dw)/2,oy=(h-dh)/2;
      ac.drawImage(img,ox,oy,dw,dh);bc.drawImage(depth,ox,oy,dw,dh);
      rgba=ac.getImageData(0,0,w,h).data;depths=bc.getImageData(0,0,w,h).data;out=ctx.createImageData(w,h);dirty=true;return true;
    }
    function draw(now){if(!ready||disposed||failed)return false;
      if(hover<.002&&target===0){hide();return true;}
      if(now-last<32)return true;last=now;
      try{if(!prepare())return false;const dst=out.data,zoom=1+hover*.04;
        for(let j=0;j<h;j++)for(let i=0;i<w;i++){
          const bx=Math.max(0,Math.min(w-1,Math.round((i-w/2)/zoom+w/2))),by=Math.max(0,Math.min(h-1,Math.round((j-h/2)/zoom+h/2))),bi=(by*w+bx)*4;
          const t=Math.max(0,Math.min(1,(depths[bi]/255-.18)/.77)),d=t*t*(3-2*t),amount=(.006+.026*d)*hover*.72;
          const sx=Math.max(0,Math.min(w-1,Math.round(bx-x*amount*w))),sy=Math.max(0,Math.min(h-1,Math.round(by+y*amount*h))),si=(sy*w+sx)*4,di=(j*w+i)*4;
          dst[di]=rgba[si];dst[di+1]=rgba[si+1];dst[di+2]=rgba[si+2];dst[di+3]=rgba[si+3];
        }
        ctx.putImageData(out,0,0);canvas.hidden=false;cover.classList.add('has-project-gl');return true;
      }catch(e){failed=true;ready=false;hide();console.warn('Project Canvas 2D fallback:',e.message);return false;}
    }
    return {get ready(){return ready&&!disposed&&!failed;},draw,step(dt){const a=1-Math.exp(-dt*8);x+=(tx-x)*a;y+=(ty-y)*a;hover+=(target-hover)*a;},hover(on){target=on?1:0;if(!on)tx=ty=0;},pointer(a,b){tx=a;ty=b;},reset(){x=y=tx=ty=hover=target=0;hide();},dispose(){disposed=true;ready=false;img.removeEventListener('load',load);hide();canvas.remove();}};
  }
  function createSurface(cover){
    let gl=null;try{gl=createGLSurface(cover);}catch(e){console.warn('Project WebGL:',e.message);}
    const hasDepth=!!(cover.dataset.depthSrc||cover.querySelector(':scope > img')?.dataset.depthSrc);
    if(!hasDepth)return gl;
    if(!gl)return createDepth2D(cover);
    let cpu=null,active=gl,over=false,px=0,py=0;
    function switchToCPU(){if(active!==gl)return;gl.dispose();cpu=createDepth2D(cover);active=cpu;active?.hover(over);active?.pointer(px,py);}
    // Permite carregamento assíncrono das duas imagens; se o WebGL falhar, tenta Canvas 2D.
    const timeout=setTimeout(()=>{if(!gl.ready)switchToCPU();},2500);
    return {get ready(){return !!active?.ready;},draw(t){const ok=active?.draw(t);if(active===gl&&!ok)switchToCPU();return ok;},step(dt,s){active?.step(dt,s);},hover(v){over=v;active?.hover(v);},pointer(x,y){px=x;py=y;active?.pointer(x,y);},reset(){over=false;px=py=0;active?.reset();},dispose(){clearTimeout(timeout);active?.dispose();active=null;}};
  }
  window.ProjectWebGL={createSurface};
})();

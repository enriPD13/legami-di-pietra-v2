const tf=require('@tensorflow/tfjs'),fs=require('fs'),path=require('path'),{PNG}=require('pngjs');const wasm=require('@tensorflow/tfjs-backend-wasm');
const [,,inp,out,S='3',KIND='thick']=process.argv;const s=+S;
class MultiplyBeta extends tf.layers.Layer{constructor(a){super(a||{});this.beta=(a&&a.beta)||.2}call(x){return tf.mul(Array.isArray(x)?x[0]:x,this.beta)}computeOutputShape(i){return i}static get className(){return'MultiplyBeta'}}
class PixelShuffle extends tf.layers.Layer{constructor(a){super(a||{});this.scale=(a&&a.scale)||s}computeOutputShape(i){return[i[0],i[1]&&i[1]*this.scale,i[2]&&i[2]*this.scale,i[3]/this.scale**2]}call(x){return tf.depthToSpace(Array.isArray(x)?x[0]:x,this.scale,'NHWC')}static get className(){return'PixelShuffle'+s+'x'}}
(async()=>{wasm.setWasmPaths(path.join(__dirname,'node_modules/@tensorflow/tfjs-backend-wasm/dist/'));await tf.setBackend('wasm');await tf.ready();console.log(tf.getBackend());
const d=path.join(__dirname,`node_modules/@upscalerjs/esrgan-${KIND}/models/x${s}`),mj=JSON.parse(fs.readFileSync(d+'/model.json'));
const js=JSON.stringify(mj.modelTopology);const cl=[...new Set([...js.matchAll(/"class_name":\s*"([^"]+)"/g)].map(m=>m[1]))];console.log(cl.join());
for(const C of[MultiplyBeta,PixelShuffle])tf.serialization.registerClass(C);
for(const c of cl)if(/MultiplyBeta|PixelShuffle|Shuffle/.test(c)&&!['MultiplyBeta','PixelShuffle'+s+'x'].includes(c))console.log('altro',c);
const sh=mj.weightsManifest[0],buf=Buffer.concat(sh.paths.map(p=>fs.readFileSync(d+'/'+p)));
const m=await tf.loadLayersModel({load:async()=>({modelTopology:mj.modelTopology,weightSpecs:sh.weights,weightData:buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length)})});
const im=PNG.sync.read(fs.readFileSync(inp)),W=im.width,H=im.height,P=64,pad=8,O=new PNG({width:W*s,height:H*s});
const t0=Date.now();let n=0;
for(let y=0;y<H;y+=P)for(let x=0;x<W;x+=P){const x0=Math.max(0,x-pad),y0=Math.max(0,y-pad),x1=Math.min(W,x+P+pad),y1=Math.min(H,y+P+pad),w=x1-x0,h=y1-y0,a=new Float32Array(w*h*3);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)for(let c=0;c<3;c++)a[(j*w+i)*3+c]=im.data[((y0+j)*W+x0+i)*4+c]/(255);
 const r=tf.tidy(()=>m.predict(tf.tensor4d(a,[1,h,w,3])));const q=await r.data();r.dispose();
 const ex=Math.min(W,x+P),ey=Math.min(H,y+P);for(let j=(y-y0)*s;j<(ey-y0)*s;j++)for(let i=(x-x0)*s;i<(ex-x0)*s;i++){const k=((y0*s+j)*W*s+x0*s+i)*4;for(let c=0;c<3;c++)O.data[k+c]=Math.max(0,Math.min(255,Math.round(q[(j*w*s+i)*3+c]*255)));O.data[k+3]=255}
 if(n++===0)console.log('1 tassello',Date.now()-t0,'ms; valori',Math.min(...q.slice(0,300)),Math.max(...q.slice(0,300)))}
fs.writeFileSync(out,PNG.sync.write(O));console.log('fatto',(Date.now()-t0)/1000)})();

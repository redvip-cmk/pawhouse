/* =====================================================================
   PawHouse · PIXEL renderer
   - Every frame is drawn at low resolution (1 pixel = PX screen pixels)
   - 'palette' mode (room): fixed palette + 4x4 Bayer dithering
   - 'rich' mode (scenes): soft posterization + light dithering, a painterly pixel look
   - Upscaled with nearest-neighbour (no smoothing)
   ===================================================================== */
(function(){
  // Palette: Endesga 32 + extra nature colours (night sky, aurora, flowers, wheat…)
  const HEX=('be4a2f d77643 ead4aa e4a672 b86f50 733e39 3e2731 a22633 e43b44 f77622 feae34 fee761 63c74d 3e8948 265c42 193c3e '+
    '124e89 0099db 2ce8f5 ffffff c0cbdc 8b9bb4 5a6988 3a4466 262b44 181425 ff0044 68386c b55088 f6757a e8b796 c28569 '+
    'f4e4cc d9b48f 9a7cc0 7fd8a6 3ee0a0 0b1030 1d2b53 7e2553 ff77a8 ffccaa 29adff 83769c 5f574f a8e4f0 ffd6e8 f8b4d0 '+
    '2a1a40 4b6e3a 9bbc5a d4c070 f0d890 6a4c93 0f2a3f 1f4f6f 5fa8d3 b8e0ff').split(' ');
  const PAL=HEX.map(h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]);

  // 15-bit LUT (5 bits/channel) -> nearest palette colour ("redmean" distance)
  const LUT=new Uint32Array(32768);
  (function build(){for(let r=0;r<32;r++)for(let g=0;g<32;g++)for(let b=0;b<32;b++){
    const R=r*8+4,G=g*8+4,B=b*8+4;let best=0,bd=1e12;
    for(let i=0;i<PAL.length;i++){const p=PAL[i],rm=(R+p[0])/2,dr=R-p[0],dg=G-p[1],db=B-p[2];
      const d=(2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db;if(d<bd){bd=d;best=i}}
    const p=PAL[best];LUT[(r<<10)|(g<<5)|b]=(255<<24)|(p[2]<<16)|(p[1]<<8)|p[0]}})();
  const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v/16-.47)*22);

  const lo=document.createElement('canvas'),lc=lo.getContext('2d',{willReadFrequently:true});
  const P={PX:4,bias:0,w:1,h:1,lo,lc,PAL:HEX.map(h=>'#'+h),dither:true,
    resize(W,H){this.PX=Math.max(2,Math.min(5,Math.round(Math.min(W,H)/240)))+(this.bias||0);
      this.w=Math.ceil(W/this.PX);this.h=Math.ceil(H/this.PX);lo.width=this.w;lo.height=this.h;lc.imageSmoothingEnabled=true},
    // src: full-res canvas (room) or null (scene already drawn into lo); mode: 'palette' | 'rich'
    present(view,vc,src,W,H,mode){
      if(src){lc.imageSmoothingEnabled=true;lc.drawImage(src,0,0,src.width,src.height,0,0,this.w,this.h)}
      const img=lc.getImageData(0,0,this.w,this.h),d32=new Uint32Array(img.data.buffer),w=this.w,dth=this.dither;
      if(mode==='rich'){const ST=9;for(let y=0,i=0;y<this.h;y++){const row=(y&3)<<2;
        for(let x=0;x<w;x++,i++){const v=d32[i],o=BAYER[row|(x&3)]*.38;
          let r=Math.round(((v&255)+o)/ST)*ST,g=Math.round((((v>>8)&255)+o)/ST)*ST,b=Math.round((((v>>16)&255)+o)/ST)*ST;
          r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;d32[i]=0xff000000|(b<<16)|(g<<8)|r}}}
      else for(let y=0,i=0;y<this.h;y++){const row=(y&3)<<2;
        for(let x=0;x<w;x++,i++){const v=d32[i],o=dth?BAYER[row|(x&3)]:0;
          let r=(v&255)+o,g=((v>>8)&255)+o,b=((v>>16)&255)+o;
          r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;
          d32[i]=LUT[((r>>3)<<10)|((g>>3)<<5)|(b>>3)]}}
      lc.putImageData(img,0,0);
      vc.imageSmoothingEnabled=false;vc.drawImage(lo,0,0,this.w,this.h,0,0,this.w*this.PX,this.h*this.PX)}};
  window.PawPixel=P;
})();


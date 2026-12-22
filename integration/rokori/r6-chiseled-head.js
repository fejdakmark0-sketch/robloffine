/* Robloffline v2.10.2 — R6 Chiseled Head geometry patch.
   Replaces the old flattened cube head with a faceted, beveled 3D head.
   Keeps the existing six-part R6 rig and original CubeCore movement/render loop. */
(function(){
  'use strict';
  if(!window.CubeCore) throw new Error('CubeCore must load before r6-chiseled-head.js');
  const proto=window.CubeCore.prototype;
  proto.drawChiseledHead=function(vp,x,y,z,color){
    const gl=this.gl;
    if(!this._chiseledHeadBuffer){
      const rings=[
        {y:-0.5,rx:0.37,rz:0.34},
        {y:-0.34,rx:0.46,rz:0.42},
        {y:0.28,rx:0.46,rz:0.42},
        {y:0.5,rx:0.37,rz:0.34}
      ];
      const points=[];
      for(const ring of rings){
        const row=[];
        for(let i=0;i<8;i++){
          const a=Math.PI/8+i*Math.PI/4;
          row.push([Math.cos(a)*ring.rx,ring.y,Math.sin(a)*ring.rz]);
        }
        points.push(row);
      }
      const data=[];
      const tri=(a,b,c)=>{
        const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
        const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
        let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
        const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
        for(const p of [a,b,c])data.push(...p,nx,ny,nz);
      };
      for(let r=0;r<rings.length-1;r++){
        for(let i=0;i<8;i++){
          const j=(i+1)%8,a=points[r][i],b=points[r][j],c=points[r+1][j],d=points[r+1][i];
          tri(a,b,c);tri(a,c,d);
        }
      }
      const bottom=[0,-0.5,0],top=[0,0.5,0];
      for(let i=0;i<8;i++){
        const j=(i+1)%8;
        tri(bottom,points[0][j],points[0][i]);
        tri(top,points[3][i],points[3][j]);
      }
      this._chiseledHeadBuffer=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,this._chiseledHeadBuffer);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
      this._chiseledHeadCount=data.length/6;
    }
    const model=modelMatrix(x,y,z,0.92,0.92,0.92);
    const mvp=matMul(vp,model);
    const rgb=[parseInt(color.slice(1,3),16)/255,parseInt(color.slice(3,5),16)/255,parseInt(color.slice(5,7),16)/255];
    gl.bindBuffer(gl.ARRAY_BUFFER,this._chiseledHeadBuffer);
    gl.vertexAttribPointer(this.loc.p,3,gl.FLOAT,false,24,0);
    gl.vertexAttribPointer(this.loc.n,3,gl.FLOAT,false,24,12);
    gl.uniformMatrix4fv(this.loc.model,false,model);
    gl.uniformMatrix4fv(this.loc.mvp,false,mvp);
    gl.uniform4fv(this.loc.color,new Float32Array([...rgb,1]));
    gl.drawArrays(gl.TRIANGLES,0,this._chiseledHeadCount);
  };
  const original=proto.drawCube;
  proto.drawCube=function(vp,x,y,z,sx,sy,sz,color){
    if(Math.abs(sx-1.25)<0.001&&Math.abs(sy-0.625)<0.001&&Math.abs(sz-0.625)<0.001){
      return this.drawChiseledHead(vp,x,y,z,color||'#A3A2A5');
    }
    return original.call(this,vp,x,y,z,sx,sy,sz,color);
  };
  window.RoblofflineR6Head={type:'ChiseledHead',geometry:'faceted-beveled-prism',rig:'R6'};
})();
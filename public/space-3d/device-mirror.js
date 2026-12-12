import * as THREE from './vendor/three.module.min.js';

// No walls surround a standalone exhibit. Use a cool silver studio backdrop
// only in the reflected view, leaving the actual chair and rails in front.
function studioBackdrop() {
  const width=72, height=144;
  const pixels=new Uint8Array(width*height*4);
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const t=(y+.5)/height, u=(x+.5)/width;
    const ray=t-.26*u;
    const shine=.36*Math.exp(-(((ray-.51)/.113)**2))+.12*Math.exp(-(((ray-.36)/.016)**2));
    const l=.42+.25*t+shine;
    const i=(y*width+x)*4;
    pixels[i]=Math.min(255,224*l);
    pixels[i+1]=Math.min(255,245*l);
    pixels[i+2]=Math.min(255,255*l);
    pixels[i+3]=255;
  }
  const texture=new THREE.DataTexture(pixels,width,height);
  texture.magFilter=THREE.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

// The mirror is a single PlaneGeometry, ordered TL, TR, BL, BR. Compute the
// off-axis frustum from its transformed corners, including the installation's
// lean and any edits to the furniture pose. The silver plane itself is the
// near clip plane, so the wall behind it can't leak into the reflected view.
export function silverPanel() {
  const target=new THREE.WebGLRenderTarget(224,672,{ depthBuffer:true });
  target.texture.wrapS=THREE.RepeatWrapping;
  target.texture.repeat.x=-1;
  target.texture.offset.x=1;
  const material=new THREE.MeshBasicMaterial({ map:target.texture,color:'#ebf3f4' });
  const reflection=new THREE.PerspectiveCamera();
  const tl=new THREE.Vector3(), tr=new THREE.Vector3(), bl=new THREE.Vector3();
  const across=new THREE.Vector3(), up=new THREE.Vector3(), normal=new THREE.Vector3();
  const eye=new THREE.Vector3(), relative=new THREE.Vector3();
  let updating=false;
  let studio;
  material.addEventListener('dispose',()=>{target.dispose();studio?.dispose();});
  // Bind to the material because the station batcher and inspection viewer
  // create new leaf meshes while preserving their material and vertex order.
  material.onBeforeRender=(renderer,scene,camera,geometry,panel)=>{
    if(updating||!camera.isPerspectiveCamera||scene.overrideMaterial) return;
    const {position}=geometry.attributes;
    tl.fromBufferAttribute(position,0).applyMatrix4(panel.matrixWorld);
    tr.fromBufferAttribute(position,1).applyMatrix4(panel.matrixWorld);
    bl.fromBufferAttribute(position,2).applyMatrix4(panel.matrixWorld);
    across.subVectors(tr,tl).normalize();
    up.subVectors(tl,bl).normalize();
    normal.crossVectors(across,up).normalize();
    eye.setFromMatrixPosition(camera.matrixWorld);
    const near=relative.subVectors(eye,tl).dot(normal);
    if(near<.035) return;

    reflection.position.copy(eye).addScaledVector(normal,-2*near);
    reflection.up.copy(up);
    reflection.lookAt(relative.copy(reflection.position).add(normal));
    reflection.layers.mask=camera.layers.mask;
    reflection.near=near;
    reflection.far=near+20;
    const left=relative.subVectors(eye,tr).dot(across);
    const right=relative.subVectors(eye,tl).dot(across);
    const top=relative.subVectors(tl,eye).dot(up);
    const bottom=relative.subVectors(bl,eye).dot(up);
    reflection.projectionMatrix.makePerspective(left,right,top,bottom,near,reflection.far);
    reflection.projectionMatrixInverse.copy(reflection.projectionMatrix).invert();

    // Render only the reflected rectangle. Preserve any outer composer pass,
    // XR state, shadow maps and the renderer's current render target.
    const outer=renderer.getRenderTarget(), face=renderer.getActiveCubeFace(), level=renderer.getActiveMipmapLevel();
    const xr=renderer.xr.enabled, shadows=renderer.shadowMap.autoUpdate;
    const previousBackground=scene.background;
    const width=renderer.domElement.width<850||outer?.samples===0 ? 128 : 224;
    target.setSize(width,width*3);
    updating=true;
    try {
      panel.visible=false;
      if(scene.userData.showcase) scene.background=(studio??=studioBackdrop());
      renderer.xr.enabled=false;
      renderer.shadowMap.autoUpdate=false;
      renderer.setRenderTarget(target);
      if(!renderer.autoClear) renderer.clear();
      renderer.render(scene,reflection);
    } finally {
      renderer.setRenderTarget(outer,face,level);
      renderer.xr.enabled=xr;
      renderer.shadowMap.autoUpdate=shadows;
      scene.background=previousBackground;
      panel.visible=true;
      updating=false;
    }
  };
  return material;
}

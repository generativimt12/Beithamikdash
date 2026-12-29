import{Controls as oo,MOUSE as Ft,Quaternion as ws,Spherical as Ms,TOUCH as zt,Vector2 as pt,Vector3 as gt,Plane as ro,Ray as ao,MathUtils as lo}from"three";var As={type:"change"},Ni={type:"start"},Ds={type:"end"},Ne=new ao,Ss=new ro,co=Math.cos(70*lo.DEG2RAD),O=new gt,Y=2*Math.PI,N={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ui=1e-6,Ps=class extends oo{constructor(t,e=null){super(t,e),this.state=N.NONE,this.enabled=!0,this.target=new gt,this.cursor=new gt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ft.ROTATE,MIDDLE:Ft.DOLLY,RIGHT:Ft.PAN},this.touches={ONE:zt.ROTATE,TWO:zt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new gt,this._lastQuaternion=new ws,this._lastTargetPosition=new gt,this._quat=new ws().setFromUnitVectors(t.up,new gt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ms,this._sphericalDelta=new Ms,this._scale=1,this._panOffset=new gt,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new gt,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fo.bind(this),this._onPointerDown=uo.bind(this),this._onPointerUp=ho.bind(this),this._onContextMenu=bo.bind(this),this._onMouseWheel=vo.bind(this),this._onKeyDown=go.bind(this),this._onTouchStart=xo.bind(this),this._onTouchMove=yo.bind(this),this._onMouseDown=po.bind(this),this._onMouseMove=mo.bind(this),this._interceptControlDown=_o.bind(this),this._interceptControlUp=To.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(As),this.update(),this.state=N.NONE}update(t=null){let e=this.object.position;O.copy(e).sub(this.target),O.applyQuaternion(this._quat),this._spherical.setFromVector3(O),this.autoRotate&&this.state===N.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Y:i>Math.PI&&(i-=Y),n<-Math.PI?n+=Y:n>Math.PI&&(n-=Y),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(O.setFromSpherical(this._spherical),O.applyQuaternion(this._quatInverse),e.copy(this.target).add(O),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=O.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new gt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new gt(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=O.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ne.origin.copy(this.object.position),Ne.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ne.direction))<co?this.object.lookAt(this.target):(Ss.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ne.intersectPlane(Ss,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ui||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ui||this._lastTargetPosition.distanceToSquared(this.target)>Ui?(this.dispatchEvent(As),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Y/60*this.autoRotateSpeed*t:Y/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){O.setFromMatrixColumn(e,0),O.multiplyScalar(-t),this._panOffset.add(O)}_panUp(t,e){this.screenSpacePanning===!0?O.setFromMatrixColumn(e,1):(O.setFromMatrixColumn(e,0),O.crossVectors(this.object.up,O)),O.multiplyScalar(t),this._panOffset.add(O)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;O.copy(n).sub(this.target);let r=O.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Y*this._rotateDelta.x/e.clientHeight),this._rotateUp(Y*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Y*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Y*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Y*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Y*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Y*this._rotateDelta.x/e.clientHeight),this._rotateUp(Y*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function uo(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function fo(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ho(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ds),this.state=N.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function po(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=N.DOLLY;break;case Ft.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=N.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=N.ROTATE}break;case Ft.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=N.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=N.PAN}break;default:this.state=N.NONE}this.state!==N.NONE&&this.dispatchEvent(Ni)}function mo(s){switch(this.state){case N.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case N.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case N.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function vo(s){this.enabled===!1||this.enableZoom===!1||this.state!==N.NONE||(s.preventDefault(),this.dispatchEvent(Ni),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ds))}function go(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function xo(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case zt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=N.TOUCH_ROTATE;break;case zt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=N.TOUCH_PAN;break;default:this.state=N.NONE}break;case 2:switch(this.touches.TWO){case zt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=N.TOUCH_DOLLY_PAN;break;case zt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=N.TOUCH_DOLLY_ROTATE;break;default:this.state=N.NONE}break;default:this.state=N.NONE}this.state!==N.NONE&&this.dispatchEvent(Ni)}function yo(s){switch(this._trackPointer(s),this.state){case N.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case N.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case N.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case N.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=N.NONE}}function bo(s){this.enabled!==!1&&s.preventDefault()}function _o(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function To(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}import{BoxGeometry as wo,Vector3 as ce}from"three";var le=new ce;function it(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;le.copy(t),le[i]=0,le.normalize();let h=.5*o/(o+a),c=1-le.angleTo(s)/l;return Math.sign(le[e])===1?c*h:a/(o+a)+h+h*(1-c)}var Cs=class extends wo{constructor(t=1,e=1,i=1,n=2,r=.1){if(n=n*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,n,n,n),n===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new ce,l=new ce,h=new ce(t,e,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,v=new ce,y=.5/n;for(let g=0,p=0;g<c.length;g+=3,p+=2)switch(a.fromArray(c,g),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),c[g+0]=h.x*Math.sign(a.x)+l.x*r,c[g+1]=h.y*Math.sign(a.y)+l.y*r,c[g+2]=h.z*Math.sign(a.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:v.set(1,0,0),u[p+0]=it(v,l,"z","y",r,i),u[p+1]=1-it(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),u[p+0]=1-it(v,l,"z","y",r,i),u[p+1]=1-it(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),u[p+0]=1-it(v,l,"x","z",r,t),u[p+1]=it(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),u[p+0]=1-it(v,l,"x","z",r,t),u[p+1]=1-it(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),u[p+0]=1-it(v,l,"x","y",r,t),u[p+1]=1-it(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),u[p+0]=it(v,l,"x","y",r,t),u[p+1]=1-it(v,l,"y","x",r,e);break}}};import{Color as Co,HalfFloatType as Eo,MeshDepthMaterial as Bo,NearestFilter as Is,NoBlending as Io,RGBADepthPacking as Ro,ShaderMaterial as Uo,UniformsUtils as No,WebGLRenderTarget as zo}from"three";import{BufferGeometry as Mo,Float32BufferAttribute as Es,OrthographicCamera as Ao,Mesh as So}from"three";var V=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Po=new Ao(-1,1,1,-1,0,1),zi=class extends Mo{constructor(){super(),this.setAttribute("position",new Es([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Es([0,2,0,0,2,0],2))}},Do=new zi,st=class{constructor(t){this._mesh=new So(Do,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Po)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Bs={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var Rs=class extends V{constructor(t,e,i){super(),this.scene=t,this.camera=e;let n=i.focus!==void 0?i.focus:1,r=i.aperture!==void 0?i.aperture:.025,o=i.maxblur!==void 0?i.maxblur:1;this.renderTargetDepth=new zo(1,1,{minFilter:Is,magFilter:Is,type:Eo}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Bo,this.materialDepth.depthPacking=Ro,this.materialDepth.blending=Io;let a=Bs,l=No.clone(a.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=n,l.aspect.value=e.aspect,l.aperture.value=r,l.maxblur.value=o,l.nearClip.value=e.near,l.farClip.value=e.far,this.materialBokeh=new Uo({defines:Object.assign({},a.defines),uniforms:l,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=l,this.fsQuad=new st(this.materialBokeh),this._oldClearColor=new Co}render(t,e,i){this.scene.overrideMaterial=this.materialDepth,t.getClearColor(this._oldClearColor);let n=t.getClearAlpha(),r=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this.renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this.fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(n),t.autoClear=r}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this.renderTargetDepth.setSize(t,e)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};import{Clock as Lo,HalfFloatType as Oo,NoBlending as ko,Vector2 as Ns,WebGLRenderTarget as Vo}from"three";var Tt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};import{ShaderMaterial as Us,UniformsUtils as Fo}from"three";var ze=class extends V{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Us?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fo.clone(t.uniforms),this.material=new Us({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new st(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ue=class extends V{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Fe=class extends V{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var zs=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Ns);this._width=i.width,this._height=i.height,e=new Vo(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oo}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ze(Tt),this.copyPass.material.blending=ko,this.clock=new Lo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ue!==void 0&&(o instanceof ue?i=!0:o instanceof Fe&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ns);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};import{AddEquation as ke,Color as Zo,CustomBlending as Ko,DataTexture as Qo,DepthTexture as $o,DepthStencilFormat as Jo,DstAlphaFactor as Os,DstColorFactor as ks,HalfFloatType as Vs,MeshNormalMaterial as tr,NearestFilter as Hs,NoBlending as wt,RepeatWrapping as js,RGBAFormat as er,ShaderMaterial as pe,UniformsUtils as me,UnsignedByteType as ir,UnsignedInt248Type as sr,WebGLRenderTarget as Gs,ZeroFactor as Ve}from"three";import{DataTexture as Ho,Matrix4 as Fi,RepeatWrapping as Fs,Vector2 as jo,Vector3 as Li}from"three";var fe={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new jo},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Fi},cameraProjectionMatrixInverse:{value:new Fi},cameraWorldMatrix:{value:new Fi},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new Li(-1,-1,-1)},sceneBoxMax:{value:new Li(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},he={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Le={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Ls(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=Go(t),i=e.length,n=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,h=new Li(Math.cos(l),Math.sin(l),0).normalize();n[o*4]=(h.x*.5+.5)*255,n[o*4+1]=(h.y*.5+.5)*255,n[o*4+2]=127,n[o*4+3]=255}let r=new Ho(n,t,t);return r.wrapS=Fs,r.wrapT=Fs,r.needsUpdate=!0,r}function Go(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0),n=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(n===-1&&r===t?(r=t-2,n=0):(r===t&&(r=0),n<0&&(n=t-1)),i[n*t+r]!==0){r-=2,n++;continue}else i[n*t+r]=o++;r++,n--}return i}import{Matrix4 as Wo,Vector2 as Xo,Vector3 as qo}from"three";var de={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Oi(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Xo},cameraProjectionMatrixInverse:{value:new Wo},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Oi(s,t,e){let i=Yo(s,t,e),n="vec3[SAMPLES](";for(let r=0;r<s;r++){let o=i[r];n+=`vec3(${o.x}, ${o.y}, ${o.z})${r<s-1?",":")"}`}return n}function Yo(s,t,e){let i=[];for(let n=0;n<s;n++){let r=2*Math.PI*t*n/s,o=Math.pow(n/(s-1),e);i.push(new qo(Math.cos(r),Math.sin(r),o))}return i}var Oe=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,r){return t[0]*e+t[1]*i+t[2]*n+t[3]*r}noise(t,e){let i,n,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),h=Math.floor(e+a),c=(3-Math.sqrt(3))/6,f=(l+h)*c,u=l-f,d=h-f,v=t-u,y=e-d,g,p;v>y?(g=1,p=0):(g=0,p=1);let m=v-g+c,x=y-p+c,_=v-1+2*c,b=y-1+2*c,w=l&255,T=h&255,M=this.perm[w+this.perm[T]]%12,A=this.perm[w+g+this.perm[T+p]]%12,S=this.perm[w+1+this.perm[T+1]]%12,D=.5-v*v-y*y;D<0?i=0:(D*=D,i=D*D*this.dot(this.grad3[M],v,y));let P=.5-m*m-x*x;P<0?n=0:(P*=P,n=P*P*this.dot(this.grad3[A],m,x));let C=.5-_*_-b*b;return C<0?r=0:(C*=C,r=C*C*this.dot(this.grad3[S],_,b)),70*(i+n+r)}noise3d(t,e,i){let n,r,o,a,h=(t+e+i)*.3333333333333333,c=Math.floor(t+h),f=Math.floor(e+h),u=Math.floor(i+h),d=1/6,v=(c+f+u)*d,y=c-v,g=f-v,p=u-v,m=t-y,x=e-g,_=i-p,b,w,T,M,A,S;m>=x?x>=_?(b=1,w=0,T=0,M=1,A=1,S=0):m>=_?(b=1,w=0,T=0,M=1,A=0,S=1):(b=0,w=0,T=1,M=1,A=0,S=1):x<_?(b=0,w=0,T=1,M=0,A=1,S=1):m<_?(b=0,w=1,T=0,M=0,A=1,S=1):(b=0,w=1,T=0,M=1,A=1,S=0);let D=m-b+d,P=x-w+d,C=_-T+d,E=m-M+2*d,I=x-A+2*d,R=_-S+2*d,k=m-1+3*d,Q=x-1+3*d,U=_-1+3*d,lt=c&255,ct=f&255,yt=u&255,ut=this.perm[lt+this.perm[ct+this.perm[yt]]]%12,ft=this.perm[lt+b+this.perm[ct+w+this.perm[yt+T]]]%12,ht=this.perm[lt+M+this.perm[ct+A+this.perm[yt+S]]]%12,q=this.perm[lt+1+this.perm[ct+1+this.perm[yt+1]]]%12,dt=.6-m*m-x*x-_*_;dt<0?n=0:(dt*=dt,n=dt*dt*this.dot3(this.grad3[ut],m,x,_));let $=.6-D*D-P*P-C*C;$<0?r=0:($*=$,r=$*$*this.dot3(this.grad3[ft],D,P,C));let vt=.6-E*E-I*I-R*R;vt<0?o=0:(vt*=vt,o=vt*vt*this.dot3(this.grad3[ht],E,I,R));let W=.6-k*k-Q*Q-U*U;return W<0?a=0:(W*=W,a=W*W*this.dot3(this.grad3[q],k,Q,U)),32*(n+r+o+a)}noise4d(t,e,i,n){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20,c,f,u,d,v,y=(t+e+i+n)*l,g=Math.floor(t+y),p=Math.floor(e+y),m=Math.floor(i+y),x=Math.floor(n+y),_=(g+p+m+x)*h,b=g-_,w=p-_,T=m-_,M=x-_,A=t-b,S=e-w,D=i-T,P=n-M,C=A>S?32:0,E=A>D?16:0,I=S>D?8:0,R=A>P?4:0,k=S>P?2:0,Q=D>P?1:0,U=C+E+I+R+k+Q,lt=o[U][0]>=3?1:0,ct=o[U][1]>=3?1:0,yt=o[U][2]>=3?1:0,ut=o[U][3]>=3?1:0,ft=o[U][0]>=2?1:0,ht=o[U][1]>=2?1:0,q=o[U][2]>=2?1:0,dt=o[U][3]>=2?1:0,$=o[U][0]>=1?1:0,vt=o[U][1]>=1?1:0,W=o[U][2]>=1?1:0,Nt=o[U][3]>=1?1:0,xi=A-lt+h,yi=S-ct+h,bi=D-yt+h,_i=P-ut+h,Ti=A-ft+2*h,wi=S-ht+2*h,Mi=D-q+2*h,Ai=P-dt+2*h,Si=A-$+3*h,Pi=S-vt+3*h,Di=D-W+3*h,Ci=P-Nt+3*h,Ei=A-1+4*h,Bi=S-1+4*h,Ii=D-1+4*h,Ri=P-1+4*h,Jt=g&255,te=p&255,ee=m&255,ie=x&255,to=a[Jt+a[te+a[ee+a[ie]]]]%32,eo=a[Jt+lt+a[te+ct+a[ee+yt+a[ie+ut]]]]%32,io=a[Jt+ft+a[te+ht+a[ee+q+a[ie+dt]]]]%32,so=a[Jt+$+a[te+vt+a[ee+W+a[ie+Nt]]]]%32,no=a[Jt+1+a[te+1+a[ee+1+a[ie+1]]]]%32,se=.6-A*A-S*S-D*D-P*P;se<0?c=0:(se*=se,c=se*se*this.dot4(r[to],A,S,D,P));let ne=.6-xi*xi-yi*yi-bi*bi-_i*_i;ne<0?f=0:(ne*=ne,f=ne*ne*this.dot4(r[eo],xi,yi,bi,_i));let oe=.6-Ti*Ti-wi*wi-Mi*Mi-Ai*Ai;oe<0?u=0:(oe*=oe,u=oe*oe*this.dot4(r[io],Ti,wi,Mi,Ai));let re=.6-Si*Si-Pi*Pi-Di*Di-Ci*Ci;re<0?d=0:(re*=re,d=re*re*this.dot4(r[so],Si,Pi,Di,Ci));let ae=.6-Ei*Ei-Bi*Bi-Ii*Ii-Ri*Ri;return ae<0?v=0:(ae*=ae,v=ae*ae*this.dot4(r[no],Ei,Bi,Ii,Ri)),27*(c+f+u+d+v)}};var ki=class s extends V{constructor(t,e,i,n,r,o,a){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ls(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Gs(this.width,this.height,{type:Vs}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new pe({defines:Object.assign({},fe.defines),uniforms:me.clone(fe.uniforms),vertexShader:fe.vertexShader,fragmentShader:fe.fragmentShader,blending:wt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new tr,this.normalMaterial.blending=wt,this.pdMaterial=new pe({defines:Object.assign({},de.defines),uniforms:me.clone(de.uniforms),vertexShader:de.vertexShader,fragmentShader:de.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new pe({defines:Object.assign({},he.defines),uniforms:me.clone(he.uniforms),vertexShader:he.vertexShader,fragmentShader:he.fragmentShader,blending:wt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new pe({uniforms:me.clone(Tt.uniforms),vertexShader:Tt.vertexShader,fragmentShader:Tt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ks,blendDst:Ve,blendEquation:ke,blendSrcAlpha:Os,blendDstAlpha:Ve,blendEquationAlpha:ke}),this.blendMaterial=new pe({uniforms:me.clone(Le.uniforms),vertexShader:Le.vertexShader,fragmentShader:Le.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ko,blendSrc:ks,blendDst:Ve,blendEquation:ke,blendSrcAlpha:Os,blendDstAlpha:Ve,blendEquationAlpha:ke}),this.fsQuad=new st(null),this.originalClearColor=new Zo,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new $o,this.depthTexture.format=Jo,this.depthTexture.type=sr,this.normalRenderTarget=new Gs(this.width,this.height,{minFilter:Hs,magFilter:Hs,type:Vs,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Oi(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=wt,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=wt,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=wt,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=wt,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=wt,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,i,n,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,r=e.clearAlpha||r,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){let n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){let e=new Oe,i=t*t*4,n=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,h=a;n[(o*t+a)*4]=(e.noise(l,h)*.5+.5)*255,n[(o*t+a)*4+1]=(e.noise(l+t,h)*.5+.5)*255,n[(o*t+a)*4+2]=(e.noise(l,h+t)*.5+.5)*255,n[(o*t+a)*4+3]=(e.noise(l+t,h+t)*.5+.5)*255}let r=new Qo(n,t,t,er,ir);return r.wrapS=js,r.wrapT=js,r.needsUpdate=!0,r}};ki.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};import{ColorManagement as nr,RawShaderMaterial as or,UniformsUtils as rr,LinearToneMapping as ar,ReinhardToneMapping as lr,CineonToneMapping as cr,AgXToneMapping as ur,ACESFilmicToneMapping as fr,NeutralToneMapping as hr,SRGBTransfer as dr}from"three";var Ws={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Xs=class extends V{constructor(){super();let t=Ws;this.uniforms=rr.clone(t.uniforms),this.material=new or({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new st(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},nr.getTransfer(this._outputColorSpace)===dr&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ar?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ur?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hr&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};import{Color as pr}from"three";var qs=class extends V{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pr}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};import{AdditiveBlending as vr,Color as Zs,HalfFloatType as Vi,MeshBasicMaterial as gr,ShaderMaterial as He,UniformsUtils as Ks,Vector2 as Mt,Vector3 as ve,WebGLRenderTarget as Hi}from"three";import{Color as mr}from"three";var Ys={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mr(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var je=class s extends V{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Mt(t.x,t.y):new Mt(256,256),this.clearColor=new Zs(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Hi(r,o,{type:Vi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new Hi(r,o,{type:Vi});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Hi(r,o,{type:Vi});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Ys;this.highPassUniforms=Ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Mt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new ve(1,1,1),new ve(1,1,1),new ve(1,1,1),new ve(1,1,1),new ve(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=Tt;this.copyUniforms=Ks.clone(c.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:vr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Zs,this.oldClearAlpha=1,this.basic=new gr,this.fsQuad=new st(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Mt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new He({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Mt(.5,.5)},direction:{value:new Mt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};je.BlurDirectionX=new Mt(1,0);je.BlurDirectionY=new Mt(0,1);import{BufferAttribute as ge,BufferGeometry as xr,Float32BufferAttribute as Qs,InstancedBufferAttribute as tn,InterleavedBuffer as yr,InterleavedBufferAttribute as br,TriangleFanDrawMode as $s,TriangleStripDrawMode as _r,TrianglesDrawMode as Tr,Vector3 as H}from"three";function Xl(s,t,e=!0){if(!t||!t.isReady)throw new Error("BufferGeometryUtils: Initialized MikkTSpace library required.");if(!s.hasAttribute("position")||!s.hasAttribute("normal")||!s.hasAttribute("uv"))throw new Error('BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.');function i(o){if(o.normalized||o.isInterleavedBufferAttribute){let a=new Float32Array(o.count*o.itemSize);for(let l=0,h=0;l<o.count;l++)a[h++]=o.getX(l),a[h++]=o.getY(l),o.itemSize>2&&(a[h++]=o.getZ(l));return a}return o.array instanceof Float32Array?o.array:new Float32Array(o.array)}let n=s.index?s.toNonIndexed():s,r=t.generateTangents(i(n.attributes.position),i(n.attributes.normal),i(n.attributes.uv));if(e)for(let o=3;o<r.length;o+=4)r[o]*=-1;return n.setAttribute("tangent",new ge(r,4)),s!==n&&s.copy(n),s}function ql(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new xr,h=0;for(let c=0;c<s.length;++c){let f=s[c],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+c);c+=s[u].attributes.position.count}l.setIndex(f)}for(let c in r){let f=Js(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[c].length;++y)d.push(o[c][y][u]);let v=Js(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(v)}}return l}function Js(s){let t,e,i,n=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new ge(o,e,i),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=c.count;u<d;u++)for(let v=0;v<e;v++){let y=c.getComponent(u,v);a.setComponent(u+f,v,y)}}else o.set(c.array,l);l+=c.count*e}return n!==void 0&&(a.gpuType=n),a}function Yl(s){return s.isInstancedInterleavedBufferAttribute||s.isInterleavedBufferAttribute?ji(s):s.isInstancedBufferAttribute?new tn().copy(s):new ge().copy(s)}function Zl(s){let t,e=0,i=0;for(let h=0,c=s.length;h<c;++h){let f=s[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;e+=f.array.length,i+=f.itemSize}let n=new yr(new t(e),i),r=0,o=[],a=["getX","getY","getZ","getW"],l=["setX","setY","setZ","setW"];for(let h=0,c=s.length;h<c;h++){let f=s[h],u=f.itemSize,d=f.count,v=new br(n,u,r,f.normalized);o.push(v),r+=u;for(let y=0;y<d;y++)for(let g=0;g<u;g++)v[l[g]](y,f[a[g]](y))}return o}function ji(s){let t=s.data.array.constructor,e=s.count,i=s.itemSize,n=s.normalized,r=new t(e*i),o;s.isInstancedInterleavedBufferAttribute?o=new tn(r,i,n,s.meshPerAttribute):o=new ge(r,i,n);for(let a=0;a<e;a++)o.setX(a,s.getX(a)),i>=2&&o.setY(a,s.getY(a)),i>=3&&o.setZ(a,s.getZ(a)),i>=4&&o.setW(a,s.getW(a));return o}function Kl(s){let t=s.attributes,e=s.morphTargets,i=new Map;for(let n in t){let r=t[n];r.isInterleavedBufferAttribute&&(i.has(r)||i.set(r,ji(r)),t[n]=i.get(r))}for(let n in e){let r=e[n];r.isInterleavedBufferAttribute&&(i.has(r)||i.set(r,ji(r)),e[n]=i.get(r))}}function Ql(s){let t=0;for(let i in s.attributes){let n=s.getAttribute(i);t+=n.count*n.itemSize*n.array.BYTES_PER_ELEMENT}let e=s.getIndex();return t+=e?e.count*e.itemSize*e.array.BYTES_PER_ELEMENT:0,t}function $l(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=s.getIndex(),n=s.getAttribute("position"),r=i?i.count:n.count,o=0,a=Object.keys(s.attributes),l={},h={},c=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let m=0,x=a.length;m<x;m++){let _=a[m],b=s.attributes[_];l[_]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let w=s.morphAttributes[_];w&&(h[_]||(h[_]=[]),w.forEach((T,M)=>{let A=new T.array.constructor(T.count*T.itemSize);h[_][M]=new T.constructor(A,T.itemSize,T.normalized)}))}let d=t*.5,v=Math.log10(1/t),y=Math.pow(10,v),g=d*y;for(let m=0;m<r;m++){let x=i?i.getX(m):m,_="";for(let b=0,w=a.length;b<w;b++){let T=a[b],M=s.getAttribute(T),A=M.itemSize;for(let S=0;S<A;S++)_+=`${~~(M[f[S]](x)*y+g)},`}if(_ in e)c.push(e[_]);else{for(let b=0,w=a.length;b<w;b++){let T=a[b],M=s.getAttribute(T),A=s.morphAttributes[T],S=M.itemSize,D=l[T],P=h[T];for(let C=0;C<S;C++){let E=f[C],I=u[C];if(D[I](o,M[E](x)),A)for(let R=0,k=A.length;R<k;R++)P[R][I](o,A[R][E](x))}}e[_]=o,c.push(o),o++}}let p=s.clone();for(let m in s.attributes){let x=l[m];if(p.setAttribute(m,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),m in h)for(let _=0;_<h[m].length;_++){let b=h[m][_];p.morphAttributes[m][_]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(c),p}function Jl(s,t){if(t===Tr)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===$s||t===_r){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=e.count-2,n=[];if(t===$s)for(let o=1;o<=i;o++)n.push(e.getX(0)),n.push(e.getX(o)),n.push(e.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(n.push(e.getX(o)),n.push(e.getX(o+1)),n.push(e.getX(o+2))):(n.push(e.getX(o+2)),n.push(e.getX(o+1)),n.push(e.getX(o)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}function tc(s){let t=new H,e=new H,i=new H,n=new H,r=new H,o=new H,a=new H,l=new H,h=new H;function c(U,lt,ct,yt,ut,ft,ht,q){t.fromBufferAttribute(lt,ut),e.fromBufferAttribute(lt,ft),i.fromBufferAttribute(lt,ht);let dt=U.morphTargetInfluences;if(ct&&dt){a.set(0,0,0),l.set(0,0,0),h.set(0,0,0);for(let $=0,vt=ct.length;$<vt;$++){let W=dt[$],Nt=ct[$];W!==0&&(n.fromBufferAttribute(Nt,ut),r.fromBufferAttribute(Nt,ft),o.fromBufferAttribute(Nt,ht),yt?(a.addScaledVector(n,W),l.addScaledVector(r,W),h.addScaledVector(o,W)):(a.addScaledVector(n.sub(t),W),l.addScaledVector(r.sub(e),W),h.addScaledVector(o.sub(i),W)))}t.add(a),e.add(l),i.add(h)}U.isSkinnedMesh&&(U.applyBoneTransform(ut,t),U.applyBoneTransform(ft,e),U.applyBoneTransform(ht,i)),q[ut*3+0]=t.x,q[ut*3+1]=t.y,q[ut*3+2]=t.z,q[ft*3+0]=e.x,q[ft*3+1]=e.y,q[ft*3+2]=e.z,q[ht*3+0]=i.x,q[ht*3+1]=i.y,q[ht*3+2]=i.z}let f=s.geometry,u=s.material,d,v,y,g=f.index,p=f.attributes.position,m=f.morphAttributes.position,x=f.morphTargetsRelative,_=f.attributes.normal,b=f.morphAttributes.position,w=f.groups,T=f.drawRange,M,A,S,D,P,C,E,I=new Float32Array(p.count*p.itemSize),R=new Float32Array(_.count*_.itemSize);if(g!==null)if(Array.isArray(u))for(M=0,S=w.length;M<S;M++)for(P=w[M],C=Math.max(P.start,T.start),E=Math.min(P.start+P.count,T.start+T.count),A=C,D=E;A<D;A+=3)d=g.getX(A),v=g.getX(A+1),y=g.getX(A+2),c(s,p,m,x,d,v,y,I),c(s,_,b,x,d,v,y,R);else for(C=Math.max(0,T.start),E=Math.min(g.count,T.start+T.count),M=C,S=E;M<S;M+=3)d=g.getX(M),v=g.getX(M+1),y=g.getX(M+2),c(s,p,m,x,d,v,y,I),c(s,_,b,x,d,v,y,R);else if(Array.isArray(u))for(M=0,S=w.length;M<S;M++)for(P=w[M],C=Math.max(P.start,T.start),E=Math.min(P.start+P.count,T.start+T.count),A=C,D=E;A<D;A+=3)d=A,v=A+1,y=A+2,c(s,p,m,x,d,v,y,I),c(s,_,b,x,d,v,y,R);else for(C=Math.max(0,T.start),E=Math.min(p.count,T.start+T.count),M=C,S=E;M<S;M+=3)d=M,v=M+1,y=M+2,c(s,p,m,x,d,v,y,I),c(s,_,b,x,d,v,y,R);let k=new Qs(I,3),Q=new Qs(R,3);return{positionAttribute:p,normalAttribute:_,morphedPositionAttribute:k,morphedNormalAttribute:Q}}function ec(s){if(s.groups.length===0)return console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge."),s;let t=s.groups;if(t=t.sort((o,a)=>o.materialIndex!==a.materialIndex?o.materialIndex-a.materialIndex:o.start-a.start),s.getIndex()===null){let o=s.getAttribute("position"),a=[];for(let l=0;l<o.count;l+=3)a.push(l,l+1,l+2);s.setIndex(a)}let e=s.getIndex(),i=[];for(let o=0;o<t.length;o++){let a=t[o],l=a.start,h=l+a.count;for(let c=l;c<h;c++)i.push(e.getX(c))}s.dispose(),s.setIndex(i);let n=0;for(let o=0;o<t.length;o++){let a=t[o];a.start=n,n+=a.count}let r=t[0];s.groups=[r];for(let o=1;o<t.length;o++){let a=t[o];r.materialIndex===a.materialIndex?r.count+=a.count:(r=a,s.groups.push(r))}return s}function ic(s,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,n=[new H,new H,new H],r=new H,o=new H,a=new H,l=new H;function h(y){let g=~~(y.x*i),p=~~(y.y*i),m=~~(y.z*i);return`${g},${p},${m}`}let c=s.index?s.toNonIndexed():s,f=c.attributes.position,u={};for(let y=0,g=f.count/3;y<g;y++){let p=3*y,m=n[0].fromBufferAttribute(f,p+0),x=n[1].fromBufferAttribute(f,p+1),_=n[2].fromBufferAttribute(f,p+2);r.subVectors(_,x),o.subVectors(m,x);let b=new H().crossVectors(r,o).normalize();for(let w=0;w<3;w++){let T=n[w],M=h(T);M in u||(u[M]=[]),u[M].push(b)}}let d=new Float32Array(f.count*3),v=new ge(d,3,!1);for(let y=0,g=f.count/3;y<g;y++){let p=3*y,m=n[0].fromBufferAttribute(f,p+0),x=n[1].fromBufferAttribute(f,p+1),_=n[2].fromBufferAttribute(f,p+2);r.subVectors(_,x),o.subVectors(m,x),a.crossVectors(r,o).normalize();for(let b=0;b<3;b++){let w=n[b],T=h(w),M=u[T];l.set(0,0,0);for(let A=0,S=M.length;A<S;A++){let D=M[A];a.dot(D)>e&&l.add(D)}l.normalize(),v.setXYZ(p+b,l.x,l.y,l.z)}}return c.setAttribute("normal",v),c}import*as Fn from"three";import{BufferAttribute as Et,Vector3 as B,Vector2 as xt,Plane as Ln,Line3 as _t,Triangle as Pt,Sphere as On,Matrix4 as rt,Box3 as K,BackSide as wr,DoubleSide as Mr,FrontSide as en,Object3D as Ar,Mesh as ys,BufferGeometry as De,Group as Sr,LineBasicMaterial as Pr,MeshBasicMaterial as Dr,REVISION as Cr,Ray as Er,RGBAFormat as pi,RGFormat as Br,RedFormat as Ir,RGBAIntegerFormat as es,RGIntegerFormat as kn,RedIntegerFormat as Rr,DataTexture as is,NearestFilter as Zt,IntType as fi,UnsignedIntType as Ce,FloatType as Ee,UnsignedByteType as sn,UnsignedShortType as Ur,ByteType as nn,ShortType as Nr,Vector4 as bs,Matrix3 as zr}from"three";var Vn=0,Fr=1,Lr=2,oc=0,rc=1,on=2,hi=1.25,ss=1,Ct=32,vi=65535,Or=Math.pow(2,-24),Gi=Symbol("SKIP_GENERATION");function Hn(s){return s.index?s.index.count:s.attributes.position.count}function $t(s){return Hn(s)/3}function jn(s,t=ArrayBuffer){return s>65535?new Uint32Array(new t(4*s)):new Uint16Array(new t(2*s))}function kr(s,t){if(!s.index){let e=s.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,n=jn(e,i);s.setIndex(new Et(n,1));for(let r=0;r<e;r++)n[r]=r}}function Gn(s,t){let e=$t(s),i=t||s.drawRange,n=i.start/3,r=(i.start+i.count)/3,o=Math.max(0,n),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Wn(s,t){if(!s.groups||!s.groups.length)return Gn(s,t);let e=[],i=new Set,n=t||s.drawRange,r=n.start/3,o=(n.start+n.count)/3;for(let l of s.groups){let h=l.start/3,c=(l.start+l.count)/3;i.add(Math.max(r,h)),i.add(Math.min(o,c))}let a=Array.from(i.values()).sort((l,h)=>l-h);for(let l=0;l<a.length-1;l++){let h=a[l],c=a[l+1];e.push({offset:Math.floor(h),count:Math.floor(c-h)})}return e}function Vr(s,t){let e=$t(s),i=Wn(s,t).sort((o,a)=>o.offset-a.offset),n=i[i.length-1];n.count=Math.min(e-n.offset,n.count);let r=0;return i.forEach(({count:o})=>r+=o),e!==r}function Wi(s,t,e,i,n){let r=1/0,o=1/0,a=1/0,l=-1/0,h=-1/0,c=-1/0,f=1/0,u=1/0,d=1/0,v=-1/0,y=-1/0,g=-1/0;for(let p=t*6,m=(t+e)*6;p<m;p+=6){let x=s[p+0],_=s[p+1],b=x-_,w=x+_;b<r&&(r=b),w>l&&(l=w),x<f&&(f=x),x>v&&(v=x);let T=s[p+2],M=s[p+3],A=T-M,S=T+M;A<o&&(o=A),S>h&&(h=S),T<u&&(u=T),T>y&&(y=T);let D=s[p+4],P=s[p+5],C=D-P,E=D+P;C<a&&(a=C),E>c&&(c=E),D<d&&(d=D),D>g&&(g=D)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=h,i[5]=c,n[0]=f,n[1]=u,n[2]=d,n[3]=v,n[4]=y,n[5]=g}function Hr(s,t=null,e=null,i=null){let n=s.attributes.position,r=s.index?s.index.array:null,o=$t(s),a=n.normalized,l;t===null?(l=new Float32Array(o*6*4),e=0,i=o):(l=t,e=e||0,i=i||o);let h=n.array,c=n.offset||0,f=3;n.isInterleavedBufferAttribute&&(f=n.data.stride);let u=["getX","getY","getZ"];for(let d=e;d<e+i;d++){let v=d*3,y=d*6,g=v+0,p=v+1,m=v+2;r&&(g=r[g],p=r[p],m=r[m]),a||(g=g*f+c,p=p*f+c,m=m*f+c);for(let x=0;x<3;x++){let _,b,w;a?(_=n[u[x]](g),b=n[u[x]](p),w=n[u[x]](m)):(_=h[g+x],b=h[p+x],w=h[m+x]);let T=_;b<T&&(T=b),w<T&&(T=w);let M=_;b>M&&(M=b),w>M&&(M=w);let A=(M-T)/2,S=x*2;l[y+S+0]=T+A,l[y+S+1]=A+(Math.abs(T)+A)*Or}}return l}function z(s,t,e){return e.min.x=t[s],e.min.y=t[s+1],e.min.z=t[s+2],e.max.x=t[s+3],e.max.y=t[s+4],e.max.z=t[s+5],e}function rn(s){let t=-1,e=-1/0;for(let i=0;i<3;i++){let n=s[i+3]-s[i];n>e&&(e=n,t=i)}return t}function an(s,t){t.set(s)}function ln(s,t,e){let i,n;for(let r=0;r<3;r++){let o=r+3;i=s[r],n=t[r],e[r]=i<n?i:n,i=s[o],n=t[o],e[o]=i>n?i:n}}function Ge(s,t,e){for(let i=0;i<3;i++){let n=t[s+2*i],r=t[s+2*i+1],o=n-r,a=n+r;o<e[i]&&(e[i]=o),a>e[i+3]&&(e[i+3]=a)}}function xe(s){let t=s[3]-s[0],e=s[4]-s[1],i=s[5]-s[2];return 2*(t*e+e*i+i*t)}var bt=32,jr=(s,t)=>s.candidate-t.candidate,At=new Array(bt).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),We=new Float32Array(6);function Gr(s,t,e,i,n,r){let o=-1,a=0;if(r===Vn)o=rn(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===Fr)o=rn(s),o!==-1&&(a=Wr(e,i,n,o));else if(r===Lr){let l=xe(s),h=hi*n,c=i*6,f=(i+n)*6;for(let u=0;u<3;u++){let d=t[u],g=(t[u+3]-d)/bt;if(n<bt/4){let p=[...At];p.length=n;let m=0;for(let _=c;_<f;_+=6,m++){let b=p[m];b.candidate=e[_+2*u],b.count=0;let{bounds:w,leftCacheBounds:T,rightCacheBounds:M}=b;for(let A=0;A<3;A++)M[A]=1/0,M[A+3]=-1/0,T[A]=1/0,T[A+3]=-1/0,w[A]=1/0,w[A+3]=-1/0;Ge(_,e,w)}p.sort(jr);let x=n;for(let _=0;_<x;_++){let b=p[_];for(;_+1<x&&p[_+1].candidate===b.candidate;)p.splice(_+1,1),x--}for(let _=c;_<f;_+=6){let b=e[_+2*u];for(let w=0;w<x;w++){let T=p[w];b>=T.candidate?Ge(_,e,T.rightCacheBounds):(Ge(_,e,T.leftCacheBounds),T.count++)}}for(let _=0;_<x;_++){let b=p[_],w=b.count,T=n-b.count,M=b.leftCacheBounds,A=b.rightCacheBounds,S=0;w!==0&&(S=xe(M)/l);let D=0;T!==0&&(D=xe(A)/l);let P=ss+hi*(S*w+D*T);P<h&&(o=u,h=P,a=b.candidate)}}else{for(let x=0;x<bt;x++){let _=At[x];_.count=0,_.candidate=d+g+x*g;let b=_.bounds;for(let w=0;w<3;w++)b[w]=1/0,b[w+3]=-1/0}for(let x=c;x<f;x+=6){let w=~~((e[x+2*u]-d)/g);w>=bt&&(w=bt-1);let T=At[w];T.count++,Ge(x,e,T.bounds)}let p=At[bt-1];an(p.bounds,p.rightCacheBounds);for(let x=bt-2;x>=0;x--){let _=At[x],b=At[x+1];ln(_.bounds,b.rightCacheBounds,_.rightCacheBounds)}let m=0;for(let x=0;x<bt-1;x++){let _=At[x],b=_.count,w=_.bounds,M=At[x+1].rightCacheBounds;b!==0&&(m===0?an(w,We):ln(w,We,We)),m+=b;let A=0,S=0;m!==0&&(A=xe(We)/l);let D=n-m;D!==0&&(S=xe(M)/l);let P=ss+hi*(A*m+S*D);P<h&&(o=u,h=P,a=_.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Wr(s,t,e,i){let n=0;for(let r=t,o=t+e;r<o;r++)n+=s[r*6+i*2];return n/e}var Be=class{constructor(){this.boundingData=new Float32Array(6)}};function Xr(s,t,e,i,n,r){let o=i,a=i+n-1,l=r.pos,h=r.axis*2;for(;;){for(;o<=a&&e[o*6+h]<l;)o++;for(;o<=a&&e[a*6+h]>=l;)a--;if(o<a){for(let c=0;c<3;c++){let f=t[o*3+c];t[o*3+c]=t[a*3+c],t[a*3+c]=f}for(let c=0;c<6;c++){let f=e[o*6+c];e[o*6+c]=e[a*6+c],e[a*6+c]=f}o++,a--}else return o}}function qr(s,t,e,i,n,r){let o=i,a=i+n-1,l=r.pos,h=r.axis*2;for(;;){for(;o<=a&&e[o*6+h]<l;)o++;for(;o<=a&&e[a*6+h]>=l;)a--;if(o<a){let c=s[o];s[o]=s[a],s[a]=c;for(let f=0;f<6;f++){let u=e[o*6+f];e[o*6+f]=e[a*6+f],e[a*6+f]=u}o++,a--}else return o}}function X(s,t){return t[s+15]===65535}function Z(s,t){return t[s+6]}function J(s,t){return t[s+14]}function nt(s){return s+8}function tt(s,t){return t[s+6]}function _s(s,t){return t[s+7]}var Xn,Se,di,qn,Yr=Math.pow(2,32);function ns(s){return"count"in s?1:1+ns(s.left)+ns(s.right)}function Zr(s,t,e){return Xn=new Float32Array(e),Se=new Uint32Array(e),di=new Uint16Array(e),qn=new Uint8Array(e),os(s,t)}function os(s,t){let e=s/4,i=s/2,n="count"in t,r=t.boundingData;for(let o=0;o<6;o++)Xn[e+o]=r[o];if(n)if(t.buffer){let o=t.buffer;qn.set(new Uint8Array(o),s);for(let a=s,l=s+o.byteLength;a<l;a+=Ct){let h=a/2;X(h,di)||(Se[a/4+6]+=e)}return s+o.byteLength}else{let o=t.offset,a=t.count;return Se[e+6]=o,di[i+14]=a,di[i+15]=vi,s+Ct}else{let o=t.left,a=t.right,l=t.splitAxis,h;if(h=os(s+Ct,o),h/4>Yr)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Se[e+6]=h/4,h=os(h,a),Se[e+7]=l,h}}function Kr(s,t){let e=(s.index?s.index.count:s.attributes.position.count)/3,i=e>2**16,n=i?4:2,r=t?new SharedArrayBuffer(e*n):new ArrayBuffer(e*n),o=i?new Uint32Array(r):new Uint16Array(r);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function Qr(s,t,e,i,n){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:l,onProgress:h,indirect:c}=n,f=s._indirectBuffer,u=s.geometry,d=u.index?u.index.array:null,v=c?qr:Xr,y=$t(u),g=new Float32Array(6),p=!1,m=new Be;return Wi(t,e,i,m.boundingData,g),_(m,e,i,g),m;function x(b){h&&h(b/y)}function _(b,w,T,M=null,A=0){if(!p&&A>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(u))),T<=a||A>=r)return x(w+T),b.offset=w,b.count=T,b;let S=Gr(b.boundingData,M,t,w,T,l);if(S.axis===-1)return x(w+T),b.offset=w,b.count=T,b;let D=v(f,d,t,w,T,S);if(D===w||D===w+T)x(w+T),b.offset=w,b.count=T;else{b.splitAxis=S.axis;let P=new Be,C=w,E=D-w;b.left=P,Wi(t,C,E,P.boundingData,g),_(P,C,E,g,A+1);let I=new Be,R=D,k=T-E;b.right=I,Wi(t,R,k,I.boundingData,g),_(I,R,k,g,A+1)}return b}}function $r(s,t){let e=s.geometry;t.indirect&&(s._indirectBuffer=Kr(e,t.useSharedArrayBuffer),Vr(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),s._indirectBuffer||kr(e,t);let i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,n=Hr(e),r=t.indirect?Gn(e,t.range):Wn(e,t.range);s._roots=r.map(o=>{let a=Qr(s,n,o.offset,o.count,t),l=ns(a),h=new i(Ct*l);return Zr(0,a,h),h})}var at=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,n=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];i=l<i?l:i,n=l>n?l:n}this.min=i,this.max=n}setFromPoints(t,e){let i=1/0,n=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);i=l<i?l:i,n=l>n?l:n}this.min=i,this.max=n}isSeparated(t){return this.min>t.max||t.min>this.max}};at.prototype.setFromBox=(function(){let s=new B;return function(e,i){let n=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let c=0;c<=1;c++){s.x=n.x*l+r.x*(1-l),s.y=n.y*h+r.y*(1-h),s.z=n.z*c+r.z*(1-c);let f=e.dot(s);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var ac=(function(){let s=new at;return function(e,i){let n=e.points,r=e.satAxes,o=e.satBounds,a=i.points,l=i.satAxes,h=i.satBounds;for(let c=0;c<3;c++){let f=o[c],u=r[c];if(s.setFromPoints(u,a),f.isSeparated(s))return!1}for(let c=0;c<3;c++){let f=h[c],u=l[c];if(s.setFromPoints(u,n),f.isSeparated(s))return!1}}})(),Jr=(function(){let s=new B,t=new B,e=new B;return function(n,r,o){let a=n.start,l=s,h=r.start,c=t;e.subVectors(a,h),s.subVectors(n.end,n.start),t.subVectors(r.end,r.start);let f=e.dot(c),u=c.dot(l),d=c.dot(c),v=e.dot(l),g=l.dot(l)*d-u*u,p,m;g!==0?p=(f*u-v*d)/g:p=0,m=(f+p*u)/d,o.x=p,o.y=m}})(),Ts=(function(){let s=new xt,t=new B,e=new B;return function(n,r,o,a){Jr(n,r,s);let l=s.x,h=s.y;if(l>=0&&l<=1&&h>=0&&h<=1){n.at(l,o),r.at(h,a);return}else if(l>=0&&l<=1){h<0?r.at(0,a):r.at(1,a),n.closestPointToPoint(a,!0,o);return}else if(h>=0&&h<=1){l<0?n.at(0,o):n.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let c;l<0?c=n.start:c=n.end;let f;h<0?f=r.start:f=r.end;let u=t,d=e;if(n.closestPointToPoint(f,!0,t),r.closestPointToPoint(c,!0,e),u.distanceToSquared(f)<=d.distanceToSquared(c)){o.copy(u),a.copy(f);return}else{o.copy(c),a.copy(d);return}}}})(),ta=(function(){let s=new B,t=new B,e=new Ln,i=new _t;return function(r,o){let{radius:a,center:l}=r,{a:h,b:c,c:f}=o;if(i.start=h,i.end=c,i.closestPointToPoint(l,!0,s).distanceTo(l)<=a||(i.start=h,i.end=f,i.closestPointToPoint(l,!0,s).distanceTo(l)<=a)||(i.start=c,i.end=f,i.closestPointToPoint(l,!0,s).distanceTo(l)<=a))return!0;let y=o.getPlane(e);if(Math.abs(y.distanceToPoint(l))<=a){let p=y.projectPoint(l,t);if(o.containsPoint(p))return!0}return!1}})(),ea=1e-15;function Xi(s){return Math.abs(s)<ea}var et=class extends Pt{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new B),this.satBounds=new Array(4).fill().map(()=>new at),this.points=[this.a,this.b,this.c],this.sphere=new On,this.plane=new Ln,this.needsUpdate=!0}intersectsSphere(t){return ta(t,this)}update(){let t=this.a,e=this.b,i=this.c,n=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,n);let h=r[1],c=o[1];h.subVectors(t,e),c.setFromPoints(h,n);let f=r[2],u=o[2];f.subVectors(e,i),u.setFromPoints(f,n);let d=r[3],v=o[3];d.subVectors(i,t),v.setFromPoints(d,n),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};et.prototype.closestPointToSegment=(function(){let s=new B,t=new B,e=new _t;return function(n,r=null,o=null){let{start:a,end:l}=n,h=this.points,c,f=1/0;for(let u=0;u<3;u++){let d=(u+1)%3;e.start.copy(h[u]),e.end.copy(h[d]),Ts(e,n,s,t),c=s.distanceToSquared(t),c<f&&(f=c,r&&r.copy(s),o&&o.copy(t))}return this.closestPointToPoint(a,s),c=a.distanceToSquared(s),c<f&&(f=c,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(l,s),c=l.distanceToSquared(s),c<f&&(f=c,r&&r.copy(s),o&&o.copy(l)),Math.sqrt(f)}})();et.prototype.intersectsTriangle=(function(){let s=new et,t=new Array(3),e=new Array(3),i=new at,n=new at,r=new B,o=new B,a=new B,l=new B,h=new B,c=new _t,f=new _t,u=new _t,d=new B;function v(y,g,p){let m=y.points,x=0,_=-1;for(let b=0;b<3;b++){let{start:w,end:T}=c;w.copy(m[b]),T.copy(m[(b+1)%3]),c.delta(o);let M=Xi(g.distanceToPoint(w));if(Xi(g.normal.dot(o))&&M){p.copy(c),x=2;break}let A=g.intersectLine(c,d);if(!A&&M&&d.copy(w),(A||M)&&!Xi(d.distanceTo(T))){if(x<=1)(x===1?p.start:p.end).copy(d),M&&(_=x);else if(x>=2){(_===1?p.start:p.end).copy(d),x=2;break}if(x++,x===2&&_===-1)break}}return x}return function(g,p=null,m=!1){this.needsUpdate&&this.update(),g.isExtendedTriangle?g.needsUpdate&&g.update():(s.copy(g),s.update(),g=s);let x=this.plane,_=g.plane;if(Math.abs(x.normal.dot(_.normal))>1-1e-10){let b=this.satBounds,w=this.satAxes;e[0]=g.a,e[1]=g.b,e[2]=g.c;for(let A=0;A<4;A++){let S=b[A],D=w[A];if(i.setFromPoints(D,e),S.isSeparated(i))return!1}let T=g.satBounds,M=g.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let A=0;A<4;A++){let S=T[A],D=M[A];if(i.setFromPoints(D,t),S.isSeparated(i))return!1}for(let A=0;A<4;A++){let S=w[A];for(let D=0;D<4;D++){let P=M[D];if(r.crossVectors(S,P),i.setFromPoints(r,t),n.setFromPoints(r,e),i.isSeparated(n))return!1}}return p&&(m||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let b=v(this,_,f);if(b===1&&g.containsPoint(f.end))return p&&(p.start.copy(f.end),p.end.copy(f.end)),!0;if(b!==2)return!1;let w=v(g,x,u);if(w===1&&this.containsPoint(u.end))return p&&(p.start.copy(u.end),p.end.copy(u.end)),!0;if(w!==2)return!1;if(f.delta(a),u.delta(l),a.dot(l)<0){let C=u.start;u.start=u.end,u.end=C}let T=f.start.dot(a),M=f.end.dot(a),A=u.start.dot(a),S=u.end.dot(a),D=M<A,P=T<S;return T!==S&&A!==M&&D===P?!1:(p&&(h.subVectors(f.start,u.start),h.dot(a)>0?p.start.copy(f.start):p.start.copy(u.start),h.subVectors(f.end,u.end),h.dot(a)<0?p.end.copy(f.end):p.end.copy(u.end)),!0)}}})();et.prototype.distanceToPoint=(function(){let s=new B;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})();et.prototype.distanceToTriangle=(function(){let s=new B,t=new B,e=["a","b","c"],i=new _t,n=new _t;return function(o,a=null,l=null){let h=a||l?i:null;if(this.intersectsTriangle(o,h))return(a||l)&&(a&&h.getCenter(a),l&&h.getCenter(l)),0;let c=1/0;for(let f=0;f<3;f++){let u,d=e[f],v=o[d];this.closestPointToPoint(v,s),u=v.distanceToSquared(s),u<c&&(c=u,a&&a.copy(s),l&&l.copy(v));let y=this[d];o.closestPointToPoint(y,s),u=y.distanceToSquared(s),u<c&&(c=u,a&&a.copy(y),l&&l.copy(s))}for(let f=0;f<3;f++){let u=e[f],d=e[(f+1)%3];i.set(this[u],this[d]);for(let v=0;v<3;v++){let y=e[v],g=e[(v+1)%3];n.set(o[y],o[g]),Ts(i,n,s,t);let p=s.distanceToSquared(t);p<c&&(c=p,a&&a.copy(s),l&&l.copy(t))}}return Math.sqrt(c)}})();var G=class{constructor(t,e,i){this.isOrientedBox=!0,this.min=new B,this.max=new B,this.matrix=new rt,this.invMatrix=new rt,this.points=new Array(8).fill().map(()=>new B),this.satAxes=new Array(3).fill().map(()=>new B),this.satBounds=new Array(3).fill().map(()=>new at),this.alignedSatBounds=new Array(3).fill().map(()=>new at),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};G.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,i=this.max,n=this.points;for(let h=0;h<=1;h++)for(let c=0;c<=1;c++)for(let f=0;f<=1;f++){let u=1*h|2*c|4*f,d=n[u];d.x=h?i.x:e.x,d.y=c?i.y:e.y,d.z=f?i.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=n[0];for(let h=0;h<3;h++){let c=o[h],f=r[h],u=1<<h,d=n[u];c.subVectors(a,d),f.setFromPoints(c,n)}let l=this.alignedSatBounds;l[0].setFromPointsField(n,"x"),l[1].setFromPointsField(n,"y"),l[2].setFromPointsField(n,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();G.prototype.intersectsBox=(function(){let s=new at;return function(e){this.needsUpdate&&this.update();let i=e.min,n=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=i.x,s.max=n.x,a[0].isSeparated(s)||(s.min=i.y,s.max=n.y,a[1].isSeparated(s))||(s.min=i.z,s.max=n.z,a[2].isSeparated(s)))return!1;for(let l=0;l<3;l++){let h=o[l],c=r[l];if(s.setFromBox(h,e),c.isSeparated(s))return!1}return!0}})();G.prototype.intersectsTriangle=(function(){let s=new et,t=new Array(3),e=new at,i=new at,n=new B;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){let d=a[u],v=l[u];if(e.setFromPoints(v,t),d.isSeparated(e))return!1}let h=o.satBounds,c=o.satAxes,f=this.points;for(let u=0;u<3;u++){let d=h[u],v=c[u];if(e.setFromPoints(v,f),d.isSeparated(e))return!1}for(let u=0;u<3;u++){let d=l[u];for(let v=0;v<4;v++){let y=c[v];if(n.crossVectors(d,y),e.setFromPoints(n,t),i.setFromPoints(n,f),e.isSeparated(i))return!1}}return!0}})();G.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();G.prototype.distanceToPoint=(function(){let s=new B;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})();G.prototype.distanceToBox=(function(){let s=["x","y","z"],t=new Array(12).fill().map(()=>new _t),e=new Array(12).fill().map(()=>new _t),i=new B,n=new B;return function(o,a=0,l=null,h=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||h)&&(o.getCenter(n),this.closestPointToPoint(n,i),o.closestPointToPoint(i,n),l&&l.copy(i),h&&h.copy(n)),0;let c=a*a,f=o.min,u=o.max,d=this.points,v=1/0;for(let g=0;g<8;g++){let p=d[g];n.copy(p).clamp(f,u);let m=p.distanceToSquared(n);if(m<v&&(v=m,l&&l.copy(p),h&&h.copy(n),m<c))return Math.sqrt(m)}let y=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let m=0;m<=1;m++){let x=(g+1)%3,_=(g+2)%3,b=p<<x|m<<_,w=1<<g|p<<x|m<<_,T=d[b],M=d[w];t[y].set(T,M);let S=s[g],D=s[x],P=s[_],C=e[y],E=C.start,I=C.end;E[S]=f[S],E[D]=p?f[D]:u[D],E[P]=m?f[P]:u[D],I[S]=u[S],I[D]=p?f[D]:u[D],I[P]=m?f[P]:u[D],y++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let m=0;m<=1;m++){n.x=g?u.x:f.x,n.y=p?u.y:f.y,n.z=m?u.z:f.z,this.closestPointToPoint(n,i);let x=n.distanceToSquared(i);if(x<v&&(v=x,l&&l.copy(i),h&&h.copy(n),x<c))return Math.sqrt(x)}for(let g=0;g<12;g++){let p=t[g];for(let m=0;m<12;m++){let x=e[m];Ts(p,x,i,n);let _=i.distanceToSquared(n);if(_<v&&(v=_,l&&l.copy(i),h&&h.copy(n),_<c))return Math.sqrt(_)}}return Math.sqrt(v)}})();var Re=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}},rs=class extends Re{constructor(){super(()=>new et)}},ot=new rs,as=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},F=new as,Dt,Kt,Lt=[],Xe=new Re(()=>new K);function ia(s,t,e,i,n,r){Dt=Xe.getPrimitive(),Kt=Xe.getPrimitive(),Lt.push(Dt,Kt),F.setBuffer(s._roots[t]);let o=ls(0,s.geometry,e,i,n,r);F.clearBuffer(),Xe.releasePrimitive(Dt),Xe.releasePrimitive(Kt),Lt.pop(),Lt.pop();let a=Lt.length;return a>0&&(Kt=Lt[a-1],Dt=Lt[a-2]),o}function ls(s,t,e,i,n=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:h}=F,c=s*2;if(X(c,l)){let u=Z(s,h),d=J(c,l);return z(s,a,Dt),i(u,d,!1,o,r+s,Dt)}else{let S=function(P){let{uint16Array:C,uint32Array:E}=F,I=P*2;for(;!X(I,C);)P=nt(P),I=P*2;return Z(P,E)},D=function(P){let{uint16Array:C,uint32Array:E}=F,I=P*2;for(;!X(I,C);)P=tt(P,E),I=P*2;return Z(P,E)+J(I,C)},u=nt(s),d=tt(s,h),v=u,y=d,g,p,m,x;if(n&&(m=Dt,x=Kt,z(v,a,m),z(y,a,x),g=n(m),p=n(x),p<g)){v=d,y=u;let P=g;g=p,p=P,m=x}m||(m=Dt,z(v,a,m));let _=X(v*2,l),b=e(m,_,g,o+1,r+v),w;if(b===on){let P=S(v),E=D(v)-P;w=i(P,E,!0,o+1,r+v,m)}else w=b&&ls(v,t,e,i,n,r,o+1);if(w)return!0;x=Kt,z(y,a,x);let T=X(y*2,l),M=e(x,T,p,o+1,r+y),A;if(M===on){let P=S(y),E=D(y)-P;A=i(P,E,!0,o+1,r+y,x)}else A=M&&ls(y,t,e,i,n,r,o+1);return!!A}}var ye=new B,qi=new B;function sa(s,t,e={},i=0,n=1/0){let r=i*i,o=n*n,a=1/0,l=null;if(s.shapecast({boundsTraverseOrder:c=>(ye.copy(t).clamp(c.min,c.max),ye.distanceToSquared(t)),intersectsBounds:(c,f,u)=>u<a&&u<o,intersectsTriangle:(c,f)=>{c.closestPointToPoint(t,ye);let u=t.distanceToSquared(ye);return u<a&&(qi.copy(ye),a=u,l=f),u<r}}),a===1/0)return null;let h=Math.sqrt(a);return e.point?e.point.copy(qi):e.point=qi.clone(),e.distance=h,e.faceIndex=l,e}var Ot=new B,kt=new B,Vt=new B,qe=new xt,Ye=new xt,Ze=new xt,cn=new B,un=new B,fn=new B,Ke=new B;function na(s,t,e,i,n,r,o,a){let l;if(r===wr?l=s.intersectTriangle(i,e,t,!0,n):l=s.intersectTriangle(t,e,i,r!==Mr,n),l===null)return null;let h=s.origin.distanceTo(n);return h<o||h>a?null:{distance:h,point:n.clone()}}function oa(s,t,e,i,n,r,o,a,l,h,c){Ot.fromBufferAttribute(t,r),kt.fromBufferAttribute(t,o),Vt.fromBufferAttribute(t,a);let f=na(s,Ot,kt,Vt,Ke,l,h,c);if(f){i&&(qe.fromBufferAttribute(i,r),Ye.fromBufferAttribute(i,o),Ze.fromBufferAttribute(i,a),f.uv=Pt.getInterpolation(Ke,Ot,kt,Vt,qe,Ye,Ze,new xt)),n&&(qe.fromBufferAttribute(n,r),Ye.fromBufferAttribute(n,o),Ze.fromBufferAttribute(n,a),f.uv1=Pt.getInterpolation(Ke,Ot,kt,Vt,qe,Ye,Ze,new xt)),e&&(cn.fromBufferAttribute(e,r),un.fromBufferAttribute(e,o),fn.fromBufferAttribute(e,a),f.normal=Pt.getInterpolation(Ke,Ot,kt,Vt,cn,un,fn,new B),f.normal.dot(s.direction)>0&&f.normal.multiplyScalar(-1));let u={a:r,b:o,c:a,normal:new B,materialIndex:0};Pt.getNormal(Ot,kt,Vt,u.normal),f.face=u,f.faceIndex=r}return f}function gi(s,t,e,i,n,r,o){let a=i*3,l=a+0,h=a+1,c=a+2,f=s.index;s.index&&(l=f.getX(l),h=f.getX(h),c=f.getX(c));let{position:u,normal:d,uv:v,uv1:y}=s.attributes,g=oa(e,u,d,v,y,l,h,c,t,r,o);return g?(g.faceIndex=i,n&&n.push(g),g):null}function L(s,t,e,i){let n=s.a,r=s.b,o=s.c,a=t,l=t+1,h=t+2;e&&(a=e.getX(a),l=e.getX(l),h=e.getX(h)),n.x=i.getX(a),n.y=i.getY(a),n.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(h),o.y=i.getY(h),o.z=i.getZ(h)}var Qe=new B,$e=new B,Je=new B,hn=new xt,dn=new xt,pn=new xt;function lc(s,t,e,i){let n=t.getIndex().array,r=t.getAttribute("position"),o=t.getAttribute("uv"),a=n[e*3],l=n[e*3+1],h=n[e*3+2];Qe.fromBufferAttribute(r,a),$e.fromBufferAttribute(r,l),Je.fromBufferAttribute(r,h);let c=0,f=t.groups,u=e*3;for(let v=0,y=f.length;v<y;v++){let g=f[v],{start:p,count:m}=g;if(u>=p&&u<p+m){c=g.materialIndex;break}}let d=null;return o&&(hn.fromBufferAttribute(o,a),dn.fromBufferAttribute(o,l),pn.fromBufferAttribute(o,h),i&&i.uv?d=i.uv:d=new xt,Pt.getInterpolation(s,Qe,$e,Je,hn,dn,pn,d)),i?(i.face||(i.face={}),i.face.a=a,i.face.b=l,i.face.c=h,i.face.materialIndex=c,i.face.normal||(i.face.normal=new B),Pt.getNormal(Qe,$e,Je,i.face.normal),d&&(i.uv=d),i):{face:{a,b:l,c:h,materialIndex:c,normal:Pt.getNormal(Qe,$e,Je,new B)},uv:d}}function ra(s,t,e,i,n,r,o,a){let{geometry:l,_indirectBuffer:h}=s;for(let c=i,f=i+n;c<f;c++)gi(l,t,e,c,r,o,a)}function aa(s,t,e,i,n,r,o){let{geometry:a,_indirectBuffer:l}=s,h=1/0,c=null;for(let f=i,u=i+n;f<u;f++){let d;d=gi(a,t,e,f,null,r,o),d&&d.distance<h&&(c=d,h=d.distance)}return c}function la(s,t,e,i,n,r,o){let{geometry:a}=e,{index:l}=a,h=a.attributes.position;for(let c=s,f=t+s;c<f;c++){let u;if(u=c,L(o,u*3,l,h),o.needsUpdate=!0,i(o,u,n,r))return!0}return!1}function ca(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=s.geometry,i=e.index?e.index.array:null,n=e.attributes.position,r,o,a,l,h=0,c=s._roots;for(let u=0,d=c.length;u<d;u++)r=c[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,h),h+=r.byteLength;function f(u,d,v=!1){let y=u*2;if(a[y+15]===vi){let p=o[u+6],m=a[y+14],x=1/0,_=1/0,b=1/0,w=-1/0,T=-1/0,M=-1/0;for(let A=3*p,S=3*(p+m);A<S;A++){let D=i[A],P=n.getX(D),C=n.getY(D),E=n.getZ(D);P<x&&(x=P),P>w&&(w=P),C<_&&(_=C),C>T&&(T=C),E<b&&(b=E),E>M&&(M=E)}return l[u+0]!==x||l[u+1]!==_||l[u+2]!==b||l[u+3]!==w||l[u+4]!==T||l[u+5]!==M?(l[u+0]=x,l[u+1]=_,l[u+2]=b,l[u+3]=w,l[u+4]=T,l[u+5]=M,!0):!1}else{let p=u+8,m=o[u+6],x=p+d,_=m+d,b=v,w=!1,T=!1;t?b||(w=t.has(x),T=t.has(_),b=!w&&!T):(w=!0,T=!0);let M=b||w,A=b||T,S=!1;M&&(S=f(p,d,b));let D=!1;A&&(D=f(m,d,b));let P=S||D;if(P)for(let C=0;C<3;C++){let E=p+C,I=m+C,R=l[E],k=l[E+3],Q=l[I],U=l[I+3];l[u+C]=R<Q?R:Q,l[u+C+3]=k>U?k:U}return P}}}function Bt(s,t,e,i,n){let r,o,a,l,h,c,f=1/e.direction.x,u=1/e.direction.y,d=1/e.direction.z,v=e.origin.x,y=e.origin.y,g=e.origin.z,p=t[s],m=t[s+3],x=t[s+1],_=t[s+3+1],b=t[s+2],w=t[s+3+2];return f>=0?(r=(p-v)*f,o=(m-v)*f):(r=(m-v)*f,o=(p-v)*f),u>=0?(a=(x-y)*u,l=(_-y)*u):(a=(_-y)*u,l=(x-y)*u),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(h=(b-g)*d,c=(w-g)*d):(h=(w-g)*d,c=(b-g)*d),r>c||h>o)?!1:((h>r||r!==r)&&(r=h),(c<o||o!==o)&&(o=c),r<=n&&o>=i)}function ua(s,t,e,i,n,r,o,a){let{geometry:l,_indirectBuffer:h}=s;for(let c=i,f=i+n;c<f;c++){let u=h?h[c]:c;gi(l,t,e,u,r,o,a)}}function fa(s,t,e,i,n,r,o){let{geometry:a,_indirectBuffer:l}=s,h=1/0,c=null;for(let f=i,u=i+n;f<u;f++){let d;d=gi(a,t,e,l?l[f]:f,null,r,o),d&&d.distance<h&&(c=d,h=d.distance)}return c}function ha(s,t,e,i,n,r,o){let{geometry:a}=e,{index:l}=a,h=a.attributes.position;for(let c=s,f=t+s;c<f;c++){let u;if(u=e.resolveTriangleIndex(c),L(o,u*3,l,h),o.needsUpdate=!0,i(o,u,n,r))return!0}return!1}function da(s,t,e,i,n,r,o){F.setBuffer(s._roots[t]),cs(0,s,e,i,n,r,o),F.clearBuffer()}function cs(s,t,e,i,n,r,o){let{float32Array:a,uint16Array:l,uint32Array:h}=F,c=s*2;if(X(c,l)){let u=Z(s,h),d=J(c,l);ra(t,e,i,u,d,n,r,o)}else{let u=nt(s);Bt(u,a,i,r,o)&&cs(u,t,e,i,n,r,o);let d=tt(s,h);Bt(d,a,i,r,o)&&cs(d,t,e,i,n,r,o)}}var pa=["x","y","z"];function ma(s,t,e,i,n,r){F.setBuffer(s._roots[t]);let o=us(0,s,e,i,n,r);return F.clearBuffer(),o}function us(s,t,e,i,n,r){let{float32Array:o,uint16Array:a,uint32Array:l}=F,h=s*2;if(X(h,a)){let f=Z(s,l),u=J(h,a);return aa(t,e,i,f,u,n,r)}else{let f=_s(s,l),u=pa[f],v=i.direction[u]>=0,y,g;v?(y=nt(s),g=tt(s,l)):(y=tt(s,l),g=nt(s));let m=Bt(y,o,i,n,r)?us(y,t,e,i,n,r):null;if(m){let b=m.point[u];if(v?b<=o[g+f]:b>=o[g+f+3])return m}let _=Bt(g,o,i,n,r)?us(g,t,e,i,n,r):null;return m&&_?m.distance<=_.distance?m:_:m||_||null}}var ti=new K,Ht=new et,jt=new et,be=new rt,mn=new G,ei=new G;function va(s,t,e,i){F.setBuffer(s._roots[t]);let n=fs(0,s,e,i);return F.clearBuffer(),n}function fs(s,t,e,i,n=null){let{float32Array:r,uint16Array:o,uint32Array:a}=F,l=s*2;if(n===null&&(e.boundingBox||e.computeBoundingBox(),mn.set(e.boundingBox.min,e.boundingBox.max,i),n=mn),X(l,o)){let c=t.geometry,f=c.index,u=c.attributes.position,d=e.index,v=e.attributes.position,y=Z(s,a),g=J(l,o);if(be.copy(i).invert(),e.boundsTree)return z(s,r,ei),ei.matrix.copy(be),ei.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:m=>ei.intersectsBox(m),intersectsTriangle:m=>{m.a.applyMatrix4(i),m.b.applyMatrix4(i),m.c.applyMatrix4(i),m.needsUpdate=!0;for(let x=y*3,_=(g+y)*3;x<_;x+=3)if(L(jt,x,f,u),jt.needsUpdate=!0,m.intersectsTriangle(jt))return!0;return!1}});for(let p=y*3,m=(g+y)*3;p<m;p+=3){L(Ht,p,f,u),Ht.a.applyMatrix4(be),Ht.b.applyMatrix4(be),Ht.c.applyMatrix4(be),Ht.needsUpdate=!0;for(let x=0,_=d.count;x<_;x+=3)if(L(jt,x,d,v),jt.needsUpdate=!0,Ht.intersectsTriangle(jt))return!0}}else{let c=s+8,f=a[s+6];return z(c,r,ti),!!(n.intersectsBox(ti)&&fs(c,t,e,i,n)||(z(f,r,ti),n.intersectsBox(ti)&&fs(f,t,e,i,n)))}}var ii=new rt,Yi=new G,_e=new G,ga=new B,xa=new B,ya=new B,ba=new B;function _a(s,t,e,i={},n={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Yi.set(t.boundingBox.min,t.boundingBox.max,e),Yi.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,h=a.index,c=t.attributes.position,f=t.index,u=ot.getPrimitive(),d=ot.getPrimitive(),v=ga,y=xa,g=null,p=null;n&&(g=ya,p=ba);let m=1/0,x=null,_=null;return ii.copy(e).invert(),_e.matrix.copy(ii),s.shapecast({boundsTraverseOrder:b=>Yi.distanceToBox(b),intersectsBounds:(b,w,T)=>T<m&&T<o?(w&&(_e.min.copy(b.min),_e.max.copy(b.max),_e.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:M=>_e.distanceToBox(M),intersectsBounds:(M,A,S)=>S<m&&S<o,intersectsRange:(M,A)=>{for(let S=M,D=M+A;S<D;S++){L(d,3*S,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=b,C=b+w;P<C;P++){L(u,3*P,h,l),u.needsUpdate=!0;let E=u.distanceToTriangle(d,v,g);if(E<m&&(y.copy(v),p&&p.copy(g),m=E,x=P,_=S),E<r)return!0}}}});{let T=$t(t);for(let M=0,A=T;M<A;M++){L(d,3*M,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=b,D=b+w;S<D;S++){L(u,3*S,h,l),u.needsUpdate=!0;let P=u.distanceToTriangle(d,v,g);if(P<m&&(y.copy(v),p&&p.copy(g),m=P,x=S,_=M),P<r)return!0}}}}}),ot.releasePrimitive(u),ot.releasePrimitive(d),m===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=m,i.faceIndex=x,n&&(n.point?n.point.copy(p):n.point=p.clone(),n.point.applyMatrix4(ii),y.applyMatrix4(ii),n.distance=y.sub(n.point).length(),n.faceIndex=_),i)}function Ta(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=s.geometry,i=e.index?e.index.array:null,n=e.attributes.position,r,o,a,l,h=0,c=s._roots;for(let u=0,d=c.length;u<d;u++)r=c[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,h),h+=r.byteLength;function f(u,d,v=!1){let y=u*2;if(a[y+15]===vi){let p=o[u+6],m=a[y+14],x=1/0,_=1/0,b=1/0,w=-1/0,T=-1/0,M=-1/0;for(let A=p,S=p+m;A<S;A++){let D=3*s.resolveTriangleIndex(A);for(let P=0;P<3;P++){let C=D+P;C=i?i[C]:C;let E=n.getX(C),I=n.getY(C),R=n.getZ(C);E<x&&(x=E),E>w&&(w=E),I<_&&(_=I),I>T&&(T=I),R<b&&(b=R),R>M&&(M=R)}}return l[u+0]!==x||l[u+1]!==_||l[u+2]!==b||l[u+3]!==w||l[u+4]!==T||l[u+5]!==M?(l[u+0]=x,l[u+1]=_,l[u+2]=b,l[u+3]=w,l[u+4]=T,l[u+5]=M,!0):!1}else{let p=u+8,m=o[u+6],x=p+d,_=m+d,b=v,w=!1,T=!1;t?b||(w=t.has(x),T=t.has(_),b=!w&&!T):(w=!0,T=!0);let M=b||w,A=b||T,S=!1;M&&(S=f(p,d,b));let D=!1;A&&(D=f(m,d,b));let P=S||D;if(P)for(let C=0;C<3;C++){let E=p+C,I=m+C,R=l[E],k=l[E+3],Q=l[I],U=l[I+3];l[u+C]=R<Q?R:Q,l[u+C+3]=k>U?k:U}return P}}}function wa(s,t,e,i,n,r,o){F.setBuffer(s._roots[t]),hs(0,s,e,i,n,r,o),F.clearBuffer()}function hs(s,t,e,i,n,r,o){let{float32Array:a,uint16Array:l,uint32Array:h}=F,c=s*2;if(X(c,l)){let u=Z(s,h),d=J(c,l);ua(t,e,i,u,d,n,r,o)}else{let u=nt(s);Bt(u,a,i,r,o)&&hs(u,t,e,i,n,r,o);let d=tt(s,h);Bt(d,a,i,r,o)&&hs(d,t,e,i,n,r,o)}}var Ma=["x","y","z"];function Aa(s,t,e,i,n,r){F.setBuffer(s._roots[t]);let o=ds(0,s,e,i,n,r);return F.clearBuffer(),o}function ds(s,t,e,i,n,r){let{float32Array:o,uint16Array:a,uint32Array:l}=F,h=s*2;if(X(h,a)){let f=Z(s,l),u=J(h,a);return fa(t,e,i,f,u,n,r)}else{let f=_s(s,l),u=Ma[f],v=i.direction[u]>=0,y,g;v?(y=nt(s),g=tt(s,l)):(y=tt(s,l),g=nt(s));let m=Bt(y,o,i,n,r)?ds(y,t,e,i,n,r):null;if(m){let b=m.point[u];if(v?b<=o[g+f]:b>=o[g+f+3])return m}let _=Bt(g,o,i,n,r)?ds(g,t,e,i,n,r):null;return m&&_?m.distance<=_.distance?m:_:m||_||null}}var si=new K,Gt=new et,Wt=new et,Te=new rt,vn=new G,ni=new G;function Sa(s,t,e,i){F.setBuffer(s._roots[t]);let n=ps(0,s,e,i);return F.clearBuffer(),n}function ps(s,t,e,i,n=null){let{float32Array:r,uint16Array:o,uint32Array:a}=F,l=s*2;if(n===null&&(e.boundingBox||e.computeBoundingBox(),vn.set(e.boundingBox.min,e.boundingBox.max,i),n=vn),X(l,o)){let c=t.geometry,f=c.index,u=c.attributes.position,d=e.index,v=e.attributes.position,y=Z(s,a),g=J(l,o);if(Te.copy(i).invert(),e.boundsTree)return z(s,r,ni),ni.matrix.copy(Te),ni.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:m=>ni.intersectsBox(m),intersectsTriangle:m=>{m.a.applyMatrix4(i),m.b.applyMatrix4(i),m.c.applyMatrix4(i),m.needsUpdate=!0;for(let x=y,_=g+y;x<_;x++)if(L(Wt,3*t.resolveTriangleIndex(x),f,u),Wt.needsUpdate=!0,m.intersectsTriangle(Wt))return!0;return!1}});for(let p=y,m=g+y;p<m;p++){let x=t.resolveTriangleIndex(p);L(Gt,3*x,f,u),Gt.a.applyMatrix4(Te),Gt.b.applyMatrix4(Te),Gt.c.applyMatrix4(Te),Gt.needsUpdate=!0;for(let _=0,b=d.count;_<b;_+=3)if(L(Wt,_,d,v),Wt.needsUpdate=!0,Gt.intersectsTriangle(Wt))return!0}}else{let c=s+8,f=a[s+6];return z(c,r,si),!!(n.intersectsBox(si)&&ps(c,t,e,i,n)||(z(f,r,si),n.intersectsBox(si)&&ps(f,t,e,i,n)))}}var oi=new rt,Zi=new G,we=new G,Pa=new B,Da=new B,Ca=new B,Ea=new B;function Ba(s,t,e,i={},n={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Zi.set(t.boundingBox.min,t.boundingBox.max,e),Zi.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,h=a.index,c=t.attributes.position,f=t.index,u=ot.getPrimitive(),d=ot.getPrimitive(),v=Pa,y=Da,g=null,p=null;n&&(g=Ca,p=Ea);let m=1/0,x=null,_=null;return oi.copy(e).invert(),we.matrix.copy(oi),s.shapecast({boundsTraverseOrder:b=>Zi.distanceToBox(b),intersectsBounds:(b,w,T)=>T<m&&T<o?(w&&(we.min.copy(b.min),we.max.copy(b.max),we.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:M=>we.distanceToBox(M),intersectsBounds:(M,A,S)=>S<m&&S<o,intersectsRange:(M,A)=>{for(let S=M,D=M+A;S<D;S++){let P=T.resolveTriangleIndex(S);L(d,3*P,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let C=b,E=b+w;C<E;C++){let I=s.resolveTriangleIndex(C);L(u,3*I,h,l),u.needsUpdate=!0;let R=u.distanceToTriangle(d,v,g);if(R<m&&(y.copy(v),p&&p.copy(g),m=R,x=C,_=S),R<r)return!0}}}})}else{let T=$t(t);for(let M=0,A=T;M<A;M++){L(d,3*M,f,c),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=b,D=b+w;S<D;S++){let P=s.resolveTriangleIndex(S);L(u,3*P,h,l),u.needsUpdate=!0;let C=u.distanceToTriangle(d,v,g);if(C<m&&(y.copy(v),p&&p.copy(g),m=C,x=S,_=M),C<r)return!0}}}}}),ot.releasePrimitive(u),ot.releasePrimitive(d),m===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=m,i.faceIndex=x,n&&(n.point?n.point.copy(p):n.point=p.clone(),n.point.applyMatrix4(oi),y.applyMatrix4(oi),n.distance=y.sub(n.point).length(),n.faceIndex=_),i)}function Yn(){return typeof SharedArrayBuffer<"u"}var Ie=new F.constructor,mi=new F.constructor,St=new Re(()=>new K),Xt=new K,qt=new K,Ki=new K,Qi=new K,$i=!1;function Ia(s,t,e,i){if($i)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");$i=!0;let n=s._roots,r=t._roots,o,a=0,l=0,h=new rt().copy(e).invert();for(let c=0,f=n.length;c<f;c++){Ie.setBuffer(n[c]),l=0;let u=St.getPrimitive();z(0,Ie.float32Array,u),u.applyMatrix4(h);for(let d=0,v=r.length;d<v&&(mi.setBuffer(r[d]),o=mt(0,0,e,h,i,a,l,0,0,u),mi.clearBuffer(),l+=r[d].length,!o);d++);if(St.releasePrimitive(u),Ie.clearBuffer(),a+=n[c].length,o)break}return $i=!1,o}function mt(s,t,e,i,n,r=0,o=0,a=0,l=0,h=null,c=!1){let f,u;c?(f=mi,u=Ie):(f=Ie,u=mi);let d=f.float32Array,v=f.uint32Array,y=f.uint16Array,g=u.float32Array,p=u.uint32Array,m=u.uint16Array,x=s*2,_=t*2,b=X(x,y),w=X(_,m),T=!1;if(w&&b)c?T=n(Z(t,p),J(t*2,m),Z(s,v),J(s*2,y),l,o+t,a,r+s):T=n(Z(s,v),J(s*2,y),Z(t,p),J(t*2,m),a,r+s,l,o+t);else if(w){let M=St.getPrimitive();z(t,g,M),M.applyMatrix4(e);let A=nt(s),S=tt(s,v);z(A,d,Xt),z(S,d,qt);let D=M.intersectsBox(Xt),P=M.intersectsBox(qt);T=D&&mt(t,A,i,e,n,o,r,l,a+1,M,!c)||P&&mt(t,S,i,e,n,o,r,l,a+1,M,!c),St.releasePrimitive(M)}else{let M=nt(t),A=tt(t,p);z(M,g,Ki),z(A,g,Qi);let S=h.intersectsBox(Ki),D=h.intersectsBox(Qi);if(S&&D)T=mt(s,M,e,i,n,r,o,a,l+1,h,c)||mt(s,A,e,i,n,r,o,a,l+1,h,c);else if(S)if(b)T=mt(s,M,e,i,n,r,o,a,l+1,h,c);else{let P=St.getPrimitive();P.copy(Ki).applyMatrix4(e);let C=nt(s),E=tt(s,v);z(C,d,Xt),z(E,d,qt);let I=P.intersectsBox(Xt),R=P.intersectsBox(qt);T=I&&mt(M,C,i,e,n,o,r,l,a+1,P,!c)||R&&mt(M,E,i,e,n,o,r,l,a+1,P,!c),St.releasePrimitive(P)}else if(D)if(b)T=mt(s,A,e,i,n,r,o,a,l+1,h,c);else{let P=St.getPrimitive();P.copy(Qi).applyMatrix4(e);let C=nt(s),E=tt(s,v);z(C,d,Xt),z(E,d,qt);let I=P.intersectsBox(Xt),R=P.intersectsBox(qt);T=I&&mt(A,C,i,e,n,o,r,l,a+1,P,!c)||R&&mt(A,E,i,e,n,o,r,l,a+1,P,!c),St.releasePrimitive(P)}}return T}var ri=new G,gn=new K,Ra={strategy:Vn,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Qt=class s{static serialize(t,e={}){e={cloneBuffers:!0,...e};let i=t.geometry,n=t._roots,r=t._indirectBuffer,o=i.getIndex(),a;return e.cloneBuffers?a={roots:n.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:n,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};let{index:n,roots:r,indirectBuffer:o}=t,a=new s(e,{...i,[Gi]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let l=e.getIndex();if(l===null){let h=new Et(t.index,1,!1);e.setIndex(h)}else l.array!==n&&(l.array.set(n),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Ra,[Gi]:!1},e),e.useSharedArrayBuffer&&!Yn())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Gi]||($r(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new K))),this.resolveTriangleIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i}refit(t=null){return(this.indirect?Ta:ca)(this,t)}traverse(t,e=0){let i=this._roots[e],n=new Uint32Array(i),r=new Uint16Array(i);o(0);function o(a,l=0){let h=a*2,c=r[h+15]===vi;if(c){let f=n[a+6],u=r[h+14];t(l,c,new Float32Array(i,a*4,6),f,u)}else{let f=a+Ct/4,u=n[a+6],d=n[a+7];t(l,c,new Float32Array(i,a*4,6),d)||(o(f,l+1),o(u,l+1))}}}raycast(t,e=en,i=0,n=1/0){let r=this._roots,o=this.geometry,a=[],l=e.isMaterial,h=Array.isArray(e),c=o.groups,f=l?e.side:e,u=this.indirect?wa:da;for(let d=0,v=r.length;d<v;d++){let y=h?e[c[d].materialIndex].side:f,g=a.length;if(u(this,d,y,t,a,i,n),h){let p=c[d].materialIndex;for(let m=g,x=a.length;m<x;m++)a[m].face.materialIndex=p}}return a}raycastFirst(t,e=en,i=0,n=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,l=Array.isArray(e),h=null,c=o.groups,f=a?e.side:e,u=this.indirect?Aa:ma;for(let d=0,v=r.length;d<v;d++){let y=l?e[c[d].materialIndex].side:f,g=u(this,d,y,t,i,n);g!=null&&(h==null||g.distance<h.distance)&&(h=g,l&&(g.face.materialIndex=c[d].materialIndex))}return h}intersectsGeometry(t,e){let i=!1,n=this._roots,r=this.indirect?Sa:va;for(let o=0,a=n.length;o<a&&(i=r(this,o,t,e),!i);o++);return i}shapecast(t){let e=ot.getPrimitive(),i=this.indirect?ha:la,{boundsTraverseOrder:n,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let f=o;o=(u,d,v,y,g)=>f(u,d,v,y,g)?!0:i(u,d,this,a,v,y,e)}else o||(a?o=(f,u,d,v)=>i(f,u,this,a,d,v,e):o=(f,u,d)=>d);let l=!1,h=0,c=this._roots;for(let f=0,u=c.length;f<u;f++){let d=c[f];if(l=ia(this,f,r,o,n,h),l)break;h+=d.byteLength}return ot.releasePrimitive(e),l}bvhcast(t,e,i){let{intersectsRanges:n,intersectsTriangles:r}=i,o=ot.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,h=this.indirect?v=>{let y=this.resolveTriangleIndex(v);L(o,y*3,a,l)}:v=>{L(o,v*3,a,l)},c=ot.getPrimitive(),f=t.geometry.index,u=t.geometry.attributes.position,d=t.indirect?v=>{let y=t.resolveTriangleIndex(v);L(c,y*3,f,u)}:v=>{L(c,v*3,f,u)};if(r){let v=(y,g,p,m,x,_,b,w)=>{for(let T=p,M=p+m;T<M;T++){d(T),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let A=y,S=y+g;A<S;A++)if(h(A),o.needsUpdate=!0,r(o,c,A,T,x,_,b,w))return!0}return!1};if(n){let y=n;n=function(g,p,m,x,_,b,w,T){return y(g,p,m,x,_,b,w,T)?!0:v(g,p,m,x,_,b,w,T)}}else n=v}return Ia(this,t,e,n)}intersectsBox(t,e){return ri.set(t.min,t.max,e),ri.needsUpdate=!0,this.shapecast({intersectsBounds:i=>ri.intersectsBox(i),intersectsTriangle:i=>ri.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},n={},r=0,o=1/0){return(this.indirect?Ba:_a)(this,t,e,i,n,r,o)}closestPointToPoint(t,e={},i=0,n=1/0){return sa(this,t,e,i,n)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{z(0,new Float32Array(i),gn),t.union(gn)}),t}},xn=new K,yn=new rt,ms=class extends Ar{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return ys.prototype.getVertexPosition.call(this,...t)}constructor(t,e,i=10,n=0){super(),this.material=e,this.geometry=new De,this.name="MeshBVHRootHelper",this.depth=i,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=n}raycast(){}update(){let t=this.geometry,e=this.bvh,i=this._group;if(t.dispose(),this.visible=!1,e){let n=this.depth-1,r=this.displayParents,o=0;e.traverse((u,d)=>{if(u>=n||d)return o++,!0;r&&o++},i);let a=0,l=new Float32Array(24*o);e.traverse((u,d,v)=>{let y=u>=n||d;if(y||r){z(0,v,xn);let{min:g,max:p}=xn;for(let m=-1;m<=1;m+=2){let x=m<0?g.x:p.x;for(let _=-1;_<=1;_+=2){let b=_<0?g.y:p.y;for(let w=-1;w<=1;w+=2){let T=w<0?g.z:p.z;l[a+0]=x,l[a+1]=b,l[a+2]=T,a+=3}}}return y}},i);let h,c;this.displayEdges?c=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):c=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),l.length>65535?h=new Uint32Array(c.length*o):h=new Uint16Array(c.length*o);let f=c.length;for(let u=0;u<o;u++){let d=u*8,v=u*f;for(let y=0;y<f;y++)h[v+y]=d+c[y]}t.setIndex(new Et(h,1,!1)),t.setAttribute("position",new Et(l,3,!1)),this.visible=!0}}},bn=class s extends Sr{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}constructor(t=null,e=null,i=10){t instanceof Qt&&(i=e||10,e=t,t=null),typeof e=="number"&&(i=e,e=null),super(),this.name="MeshBVHHelper",this.depth=i,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.objectIndex=0,this._roots=[];let n=new Pr({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),r=new Dr({color:65416,transparent:!0,opacity:.3,depthWrite:!1});r.color=n.color,this.edgeMaterial=n,this.meshMaterial=r,this.update()}update(){let t=this.mesh,e=this.bvh||t.geometry.boundsTree||null;if(t.isBatchedMesh&&t.boundsTrees&&!e){let n=t._drawInfo[this.objectIndex];n&&(e=t.boundsTrees[n.geometryIndex]||e)}let i=e?e._roots.length:0;for(;this._roots.length>i;){let n=this._roots.pop();n.geometry.dispose(),this.remove(n)}for(let n=0;n<i;n++){let{depth:r,edgeMaterial:o,meshMaterial:a,displayParents:l,displayEdges:h}=this;if(n>=this._roots.length){let f=new ms(e,o,r,n);this.add(f),this._roots.push(f)}let c=this._roots[n];c.bvh=e,c.depth=r,c.displayParents=l,c.displayEdges=h,c.material=h?o:a,c.update()}}updateMatrixWorld(...t){let e=this.mesh,i=this.parent;e!==null&&(e.updateWorldMatrix(!0,!1),i?this.matrix.copy(i.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&(e.getMatrixAt(this.objectIndex,yn),this.matrix.multiply(yn)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new s(this.mesh,this.bvh,this.depth)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose();let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].geometry.dispose()}};var Me=new K,_n=new K,Yt=new B;function Tn(s){switch(typeof s){case"number":return 8;case"string":return s.length*2;case"boolean":return 4;default:return 0}}function Ua(s){return/(Uint|Int|Float)(8|16|32)Array/.test(s.constructor.name)}function Na(s,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},tris:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return s.traverse((i,n,r,o,a)=>{let l=r[3]-r[0],h=r[4]-r[1],c=r[5]-r[2],f=2*(l*h+h*c+c*l);e.nodeCount++,n?(e.leafNodeCount++,e.depth.min=Math.min(i,e.depth.min),e.depth.max=Math.max(i,e.depth.max),e.tris.min=Math.min(a,e.tris.min),e.tris.max=Math.max(a,e.tris.max),e.surfaceAreaScore+=f*hi*a):(e.splits[o]++,e.surfaceAreaScore+=f*ss)},t),e.tris.min===1/0&&(e.tris.min=0,e.tris.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function cc(s){return s._roots.map((t,e)=>Na(s,e))}function uc(s){let t=new Set,e=[s],i=0;for(;e.length;){let n=e.pop();if(!t.has(n)){t.add(n);for(let r in n){if(!Object.hasOwn(n,r))continue;i+=Tn(r);let o=n[r];o&&(typeof o=="object"||typeof o=="function")?Ua(o)||Yn()&&o instanceof SharedArrayBuffer||o instanceof ArrayBuffer?i+=o.byteLength:e.push(o):i+=Tn(o)}}}return i}function fc(s){let t=s.geometry,e=[],i=t.index,n=t.getAttribute("position"),r=!0;return s.traverse((o,a,l,h,c)=>{let f={depth:o,isLeaf:a,boundingData:l,offset:h,count:c};e[o]=f,z(0,l,Me);let u=e[o-1];if(a)for(let d=h,v=h+c;d<v;d++){let y=s.resolveTriangleIndex(d),g=3*y,p=3*y+1,m=3*y+2;i&&(g=i.getX(g),p=i.getX(p),m=i.getX(m));let x;Yt.fromBufferAttribute(n,g),x=Me.containsPoint(Yt),Yt.fromBufferAttribute(n,p),x=x&&Me.containsPoint(Yt),Yt.fromBufferAttribute(n,m),x=x&&Me.containsPoint(Yt),console.assert(x,"Leaf bounds does not fully contain triangle."),r=r&&x}if(u){z(0,l,_n);let d=_n.containsBox(Me);console.assert(d,"Parent bounds does not fully contain child."),r=r&&d}}),r}function hc(s){let t=[];return s.traverse((e,i,n,r,o)=>{let a={bounds:z(0,n,new K)};i?(a.count=o,a.offset=r):(a.left=null,a.right=null),t[e]=a;let l=t[e-1];l&&(l.left===null?l.left=a:l.right=a)}),t[0]}function wn(s,t,e){return s===null?null:(s.point.applyMatrix4(t.matrixWorld),s.distance=s.point.distanceTo(e.ray.origin),s.object=t,s)}var Mn=Fn.BatchedMesh||null,za=parseInt(Cr)>=166,ai=new Er,An=new B,Sn=new rt,Fa=ys.prototype.raycast,La=Mn!==null?Mn.prototype.raycast:null,Pn=new B,j=new ys,li=[];function dc(s,t){this.isBatchedMesh?Oa.call(this,s,t):ka.call(this,s,t)}function Oa(s,t){if(this.boundsTrees){let e=this.boundsTrees,i=this._drawInfo,n=this._drawRanges,r=this.matrixWorld;j.material=this.material,j.geometry=this.geometry;let o=j.geometry.boundsTree,a=j.geometry.drawRange;j.geometry.boundingSphere===null&&(j.geometry.boundingSphere=new On);for(let l=0,h=i.length;l<h;l++){if(!this.getVisibleAt(l))continue;let c=i[l].geometryIndex;if(j.geometry.boundsTree=e[c],this.getMatrixAt(l,j.matrixWorld).premultiply(r),!j.geometry.boundsTree){this.getBoundingBoxAt(c,j.geometry.boundingBox),this.getBoundingSphereAt(c,j.geometry.boundingSphere);let f=n[c];j.geometry.setDrawRange(f.start,f.count)}j.raycast(s,li);for(let f=0,u=li.length;f<u;f++){let d=li[f];d.object=this,d.batchId=l,t.push(d)}li.length=0}j.geometry.boundsTree=o,j.geometry.drawRange=a,j.material=null,j.geometry=null}else La.call(this,s,t)}function ka(s,t){if(this.geometry.boundsTree){if(this.material===void 0)return;Sn.copy(this.matrixWorld).invert(),ai.copy(s.ray).applyMatrix4(Sn),Pn.setFromMatrixScale(this.matrixWorld),An.copy(ai.direction).multiply(Pn);let e=An.length(),i=s.near/e,n=s.far/e,r=this.geometry.boundsTree;if(s.firstHitOnly===!0){let o=wn(r.raycastFirst(ai,this.material,i,n),this,s);o&&t.push(o)}else{let o=r.raycast(ai,this.material,i,n);for(let a=0,l=o.length;a<l;a++){let h=wn(o[a],this,s);h&&t.push(h)}}}else Fa.call(this,s,t)}function pc(s={}){return this.boundsTree=new Qt(this,s),this.boundsTree}function mc(){this.boundsTree=null}function vc(s=-1,t={}){if(!za)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t.indirect&&console.warn('"Indirect" is set to false because it is not supported for BatchedMesh.'),t={...t,indirect:!1,range:null};let e=this._drawRanges,i=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(i).fill(null));let n=this.boundsTrees;for(;n.length<i;)n.push(null);if(s<0){for(let r=0;r<i;r++)t.range=e[r],n[r]=new Qt(this.geometry,t);return n}else return s<e.length&&(t.range=e[s],n[s]=new Qt(this.geometry,t)),n[s]||null}function gc(s=-1){s<0?this.boundsTrees.fill(null):s<this.boundsTree.length&&(this.boundsTrees[s]=null)}function Va(s){switch(s){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function Ha(s){switch(s){case 1:return Ir;case 2:return Br;case 3:return pi;case 4:return pi}}function Dn(s){switch(s){case 1:return Rr;case 2:return kn;case 3:return es;case 4:return es}}var Ue=class extends is{constructor(){super(),this.minFilter=Zt,this.magFilter=Zt,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,i=t.itemSize,n=t.count;if(e!==null){if(i*n%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=n*i/e}let r=t.itemSize,o=t.count,a=t.normalized,l=t.array.constructor,h=l.BYTES_PER_ELEMENT,c=this._forcedType,f=r;if(c===null)switch(l){case Float32Array:c=Ee;break;case Uint8Array:case Uint16Array:case Uint32Array:c=Ce;break;case Int8Array:case Int16Array:case Int32Array:c=fi;break}let u,d,v,y,g=Va(r);switch(c){case Ee:v=1,d=Ha(r),a&&h===1?(y=l,g+="8",l===Uint8Array?u=sn:(u=nn,g+="_SNORM")):(y=Float32Array,g+="32F",u=Ee);break;case fi:g+=h*8+"I",v=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=Dn(r),h===1?(y=Int8Array,u=nn):h===2?(y=Int16Array,u=Nr):(y=Int32Array,u=fi);break;case Ce:g+=h*8+"UI",v=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=Dn(r),h===1?(y=Uint8Array,u=sn):h===2?(y=Uint16Array,u=Ur):(y=Uint32Array,u=Ce);break}f===3&&(d===pi||d===es)&&(f=4);let p=Math.ceil(Math.sqrt(o))||1,m=f*p*p,x=new y(m),_=t.normalized;t.normalized=!1;for(let b=0;b<o;b++){let w=f*b;x[w]=t.getX(b)/v,r>=2&&(x[w+1]=t.getY(b)/v),r>=3&&(x[w+2]=t.getZ(b)/v,f===4&&(x[w+3]=1)),r>=4&&(x[w+3]=t.getW(b)/v)}t.normalized=_,this.internalFormat=g,this.format=d,this.type=u,this.image.width=p,this.image.height=p,this.image.data=x,this.needsUpdate=!0,this.dispose(),t.itemSize=i,t.count=n}},vs=class extends Ue{constructor(){super(),this._forcedType=Ce}},Cn=class extends Ue{constructor(){super(),this._forcedType=fi}},gs=class extends Ue{constructor(){super(),this._forcedType=Ee}},En=class{constructor(){this.index=new vs,this.position=new gs,this.bvhBounds=new is,this.bvhContents=new is,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(Ga(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let i=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==i.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let n=jn(Hn(e));this._cachedIndexAttr=new Et(n,1,!1)}ja(e,i,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:i,bvhContents:n}=this;t&&t.dispose(),e&&e.dispose(),i&&i.dispose(),n&&n.dispose()}};function ja(s,t,e){let i=e.array,n=s.index?s.index.array:null;for(let r=0,o=t.length;r<o;r++){let a=3*r,l=3*t[r];for(let h=0;h<3;h++)i[a+h]=n?n[l+h]:l+h}}function Ga(s,t,e){let i=s._roots;if(i.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let n=i[0],r=new Uint16Array(n),o=new Uint32Array(n),a=new Float32Array(n),l=n.byteLength/Ct,h=2*Math.ceil(Math.sqrt(l/2)),c=new Float32Array(4*h*h),f=Math.ceil(Math.sqrt(l)),u=new Uint32Array(2*f*f);for(let d=0;d<l;d++){let v=d*Ct/4,y=v*2,g=v;for(let p=0;p<3;p++)c[8*d+0+p]=a[g+0+p],c[8*d+4+p]=a[g+3+p];if(X(y,r)){let p=J(y,r),m=Z(v,o),x=4294901760|p;u[d*2+0]=x,u[d*2+1]=m}else{let p=4*tt(v,o)/Ct,m=_s(v,o);u[d*2+0]=m,u[d*2+1]=p}}t.image.data=c,t.image.width=h,t.image.height=h,t.format=pi,t.type=Ee,t.internalFormat="RGBA32F",t.minFilter=Zt,t.magFilter=Zt,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=u,e.image.width=f,e.image.height=f,e.format=kn,e.type=Ce,e.internalFormat="RG32UI",e.minFilter=Zt,e.magFilter=Zt,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var It=new B,Rt=new B,Ut=new B,Bn=new bs,ci=new B,Ji=new B,In=new bs,Rn=new bs,ui=new rt,Un=new rt;function Ae(s,t){if(!s&&!t)return;let e=s.count===t.count,i=s.normalized===t.normalized,n=s.array.constructor===t.array.constructor,r=s.itemSize===t.itemSize;if(!e||!i||!n||!r)throw new Error}function Pe(s,t=null){let e=s.array.constructor,i=s.normalized,n=s.itemSize,r=t===null?s.count:t;return new Et(new e(n*r),n,i)}function Zn(s,t,e=0){if(s.isInterleavedBufferAttribute){let i=s.itemSize;for(let n=0,r=s.count;n<r;n++){let o=n+e;t.setX(o,s.getX(n)),i>=2&&t.setY(o,s.getY(n)),i>=3&&t.setZ(o,s.getZ(n)),i>=4&&t.setW(o,s.getW(n))}}else{let i=t.array,n=i.constructor,r=i.BYTES_PER_ELEMENT*s.itemSize*e;new n(i.buffer,r,s.array.length).set(s.array)}}function Wa(s,t,e){let i=s.elements,n=t.elements;for(let r=0,o=n.length;r<o;r++)i[r]+=n[r]*e}function Nn(s,t,e){let i=s.skeleton,n=s.geometry,r=i.bones,o=i.boneInverses;In.fromBufferAttribute(n.attributes.skinIndex,t),Rn.fromBufferAttribute(n.attributes.skinWeight,t),ui.elements.fill(0);for(let a=0;a<4;a++){let l=Rn.getComponent(a);if(l!==0){let h=In.getComponent(a);Un.multiplyMatrices(r[h].matrixWorld,o[h]),Wa(ui,Un,l)}}return ui.multiply(s.bindMatrix).premultiply(s.bindMatrixInverse),e.transformDirection(ui),e}function ts(s,t,e,i,n){ci.set(0,0,0);for(let r=0,o=s.length;r<o;r++){let a=t[r],l=s[r];a!==0&&(Ji.fromBufferAttribute(l,i),e?ci.addScaledVector(Ji,a):ci.addScaledVector(Ji.sub(n),a))}n.add(ci)}function Xa(s,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new De){let i=s[0].index!==null,{useGroups:n=!1,updateIndex:r=!1,skipAttributes:o=[]}=t,a=new Set(Object.keys(s[0].attributes)),l={},h=0;e.clearGroups();for(let c=0;c<s.length;++c){let f=s[c],u=0;if(i!==(f.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let d in f.attributes){if(!a.has(d))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.');l[d]===void 0&&(l[d]=[]),l[d].push(f.attributes[d]),u++}if(u!==a.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(n){let d;if(i)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(h,d,c),h+=d}}if(i){let c=!1;if(!e.index){let f=0;for(let u=0;u<s.length;++u)f+=s[u].index.count;e.setIndex(new Et(new Uint32Array(f),1,!1)),c=!0}if(r||c){let f=e.index,u=0,d=0;for(let v=0;v<s.length;++v){let y=s[v],g=y.index;if(o[v]!==!0)for(let p=0;p<g.count;++p)f.setX(u,g.getX(p)+d),u++;d+=y.attributes.position.count}}}for(let c in l){let f=l[c];if(!(c in e.attributes)){let v=0;for(let y in f)v+=f[y].count;e.setAttribute(c,Pe(l[c][0],v))}let u=e.attributes[c],d=0;for(let v=0,y=f.length;v<y;v++){let g=f[v];o[v]!==!0&&Zn(g,u,d),d+=g.count}}return e}function qa(s,t){if(s===null||t===null)return s===t;if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ya(s){let{index:t,attributes:e}=s;if(t)for(let i=0,n=t.count;i<n;i+=3){let r=t.getX(i),o=t.getX(i+2);t.setX(i,o),t.setX(i+2,r)}else for(let i in e){let n=e[i],r=n.itemSize;for(let o=0,a=n.count;o<a;o+=3)for(let l=0;l<r;l++){let h=n.getComponent(o,l),c=n.getComponent(o+2,l);n.setComponent(o,l,c),n.setComponent(o+2,l,h)}}return s}var xs=class{constructor(t){this.matrixWorld=new rt,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,i=t.skeleton,n=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=n,i){i.boneTexture||i.computeBoneTexture(),i.update();let r=i.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==r.length?this.boneMatrices=r.slice():this.boneMatrices.set(r)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,i=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&qa(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===i)}},zn=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(i=>{i.traverseVisible(n=>{n.isMesh&&e.push(n)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new De),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new De){let e=[],{meshes:i,useGroups:n,_intermediateGeometry:r,_diffMap:o}=this;for(let a=0,l=i.length;a<l;a++){let h=i[a],c=r[a],f=o.get(h);!f||f.didChange(h)?(this._convertToStaticGeometry(h,c),e.push(!1),f?f.update():o.set(h,new xs(h))):e.push(!0)}if(r.length===0){t.setIndex(null);let a=t.attributes;for(let l in a)t.deleteAttribute(l);for(let l in this.attributes)t.setAttribute(this.attributes[l],new Et(new Float32Array(0),4,!1))}else Xa(r,{useGroups:n,skipAttributes:e},t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new De){let i=t.geometry,n=this.applyWorldTransforms,r=this.attributes.includes("normal"),o=this.attributes.includes("tangent"),a=i.attributes,l=e.attributes;!e.index&&i.index&&(e.index=i.index.clone()),l.position||e.setAttribute("position",Pe(a.position)),r&&!l.normal&&a.normal&&e.setAttribute("normal",Pe(a.normal)),o&&!l.tangent&&a.tangent&&e.setAttribute("tangent",Pe(a.tangent)),Ae(i.index,e.index),Ae(a.position,l.position),r&&Ae(a.normal,l.normal),o&&Ae(a.tangent,l.tangent);let h=a.position,c=r?a.normal:null,f=o?a.tangent:null,u=i.morphAttributes.position,d=i.morphAttributes.normal,v=i.morphAttributes.tangent,y=i.morphTargetsRelative,g=t.morphTargetInfluences,p=new zr;p.getNormalMatrix(t.matrixWorld),i.index&&e.index.array.set(i.index.array);for(let m=0,x=a.position.count;m<x;m++)It.fromBufferAttribute(h,m),c&&Rt.fromBufferAttribute(c,m),f&&(Bn.fromBufferAttribute(f,m),Ut.fromBufferAttribute(f,m)),g&&(u&&ts(u,g,y,m,It),d&&ts(d,g,y,m,Rt),v&&ts(v,g,y,m,Ut)),t.isSkinnedMesh&&(t.applyBoneTransform(m,It),c&&Nn(t,m,Rt),f&&Nn(t,m,Ut)),n&&It.applyMatrix4(t.matrixWorld),l.position.setXYZ(m,It.x,It.y,It.z),c&&(n&&Rt.applyNormalMatrix(p),l.normal.setXYZ(m,Rt.x,Rt.y,Rt.z)),f&&(n&&Ut.transformDirection(t.matrixWorld),l.tangent.setXYZW(m,Ut.x,Ut.y,Ut.z,Bn.w));for(let m in this.attributes){let x=this.attributes[m];x==="position"||x==="tangent"||x==="normal"||!(x in a)||(l[x]||e.setAttribute(x,Pe(a[x])),Ae(a[x],l[x]),Zn(a[x],l[x]))}return t.matrixWorld.determinant()<0&&Ya(e),e}},Kn=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`,Qn=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// https://www.shadertoy.com/view/ttfGWl
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0-v;

	}

	barycoord = vec3( u, v, w );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = pow( 100000.0, 2.0 );
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;
			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`,$n=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`,Jn=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`,xc=Object.freeze({__proto__:null,bvh_distance_functions:Qn,bvh_ray_functions:$n,bvh_struct_definitions:Jn,common_functions:Kn}),yc=Jn,bc=Qn,_c=`
	${Kn}
	${$n}
`;export{Fr as AVERAGE,xc as BVHShaderGLSL,Rs as BokehPass,Vn as CENTER,on as CONTAINED,zs as EffectComposer,et as ExtendedTriangle,gs as FloatVertexAttributeTexture,ki as GTAOPass,rc as INTERSECTED,Cn as IntVertexAttributeTexture,Qt as MeshBVH,bn as MeshBVHHelper,En as MeshBVHUniformStruct,oc as NOT_INTERSECTED,Ps as OrbitControls,G as OrientedBox,Xs as OutputPass,qs as RenderPass,Cs as RoundedBoxGeometry,Lr as SAH,zn as StaticGeometryGenerator,vs as UIntVertexAttributeTexture,je as UnrealBloomPass,Ue as VertexAttributeTexture,dc as acceleratedRaycast,vc as computeBatchedBoundsTree,pc as computeBoundsTree,Xl as computeMikkTSpaceTangents,tc as computeMorphedAttributes,Yl as deepCloneAttribute,ji as deinterleaveAttribute,Kl as deinterleaveGeometry,gc as disposeBatchedBoundsTree,mc as disposeBoundsTree,Ql as estimateBytesUsed,uc as estimateMemoryInBytes,cc as getBVHExtremes,hc as getJSONStructure,lc as getTriangleHitPointInfo,Zl as interleaveAttributes,Js as mergeAttributes,ql as mergeGeometries,ec as mergeGroups,$l as mergeVertices,bc as shaderDistanceFunction,_c as shaderIntersectFunction,yc as shaderStructs,ic as toCreasedNormals,Jl as toTrianglesDrawMode,fc as validateBounds};

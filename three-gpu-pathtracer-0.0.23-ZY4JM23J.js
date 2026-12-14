import{$c as kr,Aa as Xe,Ba as Wt,Bd as ye,Ca as Fr,Cd as Hr,Da as Br,Dd as mt,Ea as ut,Fa as Me,Ga as C,Ha as $,Hd as pt,Nc as N,Nd as Wr,Nf as Lr,Oa as D,Oc as Ut,Od as Ur,Rf as qr,Sc as Cr,Ta as Ae,Ua as Dr,Uc as ie,Va as ft,Wa as ht,Wc as me,Xc as Er,Ya as dt,Yc as zr,Z as Rr,Zd as Vr,ad as I,bd as V,bg as $r,cd as Nr,dd as Or,ed as z,ef as Gr,fe as H,id as xe,jd as ce,ka as Fe,l as Ye,ld as Vt,m as nt,md as K,n as lt,na as ae,nd as U,o as le,oa as ee,p as ct,q as _r,qa as E,qg as jr,ug as oe,va as q,wd as Gt,xd as j,yd as Be,za as Pr}from"./chunk-PJZIIFOE.js";import"./chunk-WOT6VMZA.js";var Ga=Object.defineProperty,La=(e,t)=>{for(var r in t)Ga(e,r,{get:t[r],enumerable:!0})};var ia=2;var qa=Math.pow(2,-24),Lt=Symbol("SKIP_GENERATION");function oa(e){return e.index?e.index.count:e.attributes.position.count}function Ge(e){return oa(e)/3}function sa(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function $a(e,t){if(!e.index){let r=e.attributes.position.count,a=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,o=sa(r,a);e.setIndex(new U(o,1));for(let i=0;i<r;i++)o[i]=i}}function na(e){let t=Ge(e),r=e.drawRange,a=r.start/3,o=(r.start+r.count)/3,i=Math.max(0,a),s=Math.min(t,o)-i;return[{offset:Math.floor(i),count:Math.floor(s)}]}function la(e){if(!e.groups||!e.groups.length)return na(e);let t=[],r=new Set,a=e.drawRange,o=a.start/3,i=(a.start+a.count)/3;for(let l of e.groups){let c=l.start/3,u=(l.start+l.count)/3;r.add(Math.max(o,c)),r.add(Math.min(i,u))}let s=Array.from(r.values()).sort((l,c)=>l-c);for(let l=0;l<s.length-1;l++){let c=s[l],u=s[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function ja(e){if(e.groups.length===0)return!1;let t=Ge(e),r=la(e).sort((i,s)=>i.offset-s.offset),a=r[r.length-1];a.count=Math.min(t-a.offset,a.count);let o=0;return r.forEach(({count:i})=>o+=i),t!==o}function qt(e,t,r,a,o){let i=1/0,s=1/0,l=1/0,c=-1/0,u=-1/0,f=-1/0,n=1/0,d=1/0,m=1/0,x=-1/0,h=-1/0,p=-1/0;for(let v=t*6,g=(t+r)*6;v<g;v+=6){let y=e[v+0],w=e[v+1],b=y-w,M=y+w;b<i&&(i=b),M>c&&(c=M),y<n&&(n=y),y>x&&(x=y);let T=e[v+2],S=e[v+3],A=T-S,R=T+S;A<s&&(s=A),R>u&&(u=R),T<d&&(d=T),T>h&&(h=T);let P=e[v+4],_=e[v+5],F=P-_,B=P+_;F<l&&(l=F),B>f&&(f=B),P<m&&(m=P),P>p&&(p=P)}a[0]=i,a[1]=s,a[2]=l,a[3]=c,a[4]=u,a[5]=f,o[0]=n,o[1]=d,o[2]=m,o[3]=x,o[4]=h,o[5]=p}function Ya(e,t=null,r=null,a=null){let o=e.attributes.position,i=e.index?e.index.array:null,s=Ge(e),l=o.normalized,c;t===null?(c=new Float32Array(s*6*4),r=0,a=s):(c=t,r=r||0,a=a||s);let u=o.array,f=o.offset||0,n=3;o.isInterleavedBufferAttribute&&(n=o.data.stride);let d=["getX","getY","getZ"];for(let m=r;m<r+a;m++){let x=m*3,h=m*6,p=x+0,v=x+1,g=x+2;i&&(p=i[p],v=i[v],g=i[g]),l||(p=p*n+f,v=v*n+f,g=g*n+f);for(let y=0;y<3;y++){let w,b,M;l?(w=o[d[y]](p),b=o[d[y]](v),M=o[d[y]](g)):(w=u[p+y],b=u[v+y],M=u[g+y]);let T=w;b<T&&(T=b),M<T&&(T=M);let S=w;b>S&&(S=b),M>S&&(S=M);let A=(S-T)/2,R=y*2;c[h+R+0]=T+A,c[h+R+1]=A+(Math.abs(T)+A)*qa}}return c}function W(e,t,r){return r.min.x=t[e],r.min.y=t[e+1],r.min.z=t[e+2],r.max.x=t[e+3],r.max.y=t[e+4],r.max.z=t[e+5],r}function Yr(e){let t=-1,r=-1/0;for(let a=0;a<3;a++){let o=e[a+3]-e[a];o>r&&(r=o,t=a)}return t}function Xr(e,t){t.set(e)}function Qr(e,t,r){let a,o;for(let i=0;i<3;i++){let s=i+3;a=e[i],o=t[i],r[i]=a<o?a:o,a=e[s],o=t[s],r[s]=a>o?a:o}}function gt(e,t,r){for(let a=0;a<3;a++){let o=t[e+2*a],i=t[e+2*a+1],s=o-i,l=o+i;s<r[a]&&(r[a]=s),l>r[a+3]&&(r[a+3]=l)}}function Qe(e){let t=e[3]-e[0],r=e[4]-e[1],a=e[5]-e[2];return 2*(t*r+r*a+a*t)}var ve=32,Xa=(e,t)=>e.candidate-t.candidate,be=new Array(ve).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),vt=new Float32Array(6);function Qa(e,t,r,a,o,i){let s=-1,l=0;if(i===0)s=Yr(t),s!==-1&&(l=(t[s]+t[s+3])/2);else if(i===1)s=Yr(e),s!==-1&&(l=Ka(r,a,o,s));else if(i===2){let c=Qe(e),u=1.25*o,f=a*6,n=(a+o)*6;for(let d=0;d<3;d++){let m=t[d],x=(t[d+3]-m)/ve;if(o<ve/4){let h=[...be];h.length=o;let p=0;for(let g=f;g<n;g+=6,p++){let y=h[p];y.candidate=r[g+2*d],y.count=0;let{bounds:w,leftCacheBounds:b,rightCacheBounds:M}=y;for(let T=0;T<3;T++)M[T]=1/0,M[T+3]=-1/0,b[T]=1/0,b[T+3]=-1/0,w[T]=1/0,w[T+3]=-1/0;gt(g,r,w)}h.sort(Xa);let v=o;for(let g=0;g<v;g++){let y=h[g];for(;g+1<v&&h[g+1].candidate===y.candidate;)h.splice(g+1,1),v--}for(let g=f;g<n;g+=6){let y=r[g+2*d];for(let w=0;w<v;w++){let b=h[w];y>=b.candidate?gt(g,r,b.rightCacheBounds):(gt(g,r,b.leftCacheBounds),b.count++)}}for(let g=0;g<v;g++){let y=h[g],w=y.count,b=o-y.count,M=y.leftCacheBounds,T=y.rightCacheBounds,S=0;w!==0&&(S=Qe(M)/c);let A=0;b!==0&&(A=Qe(T)/c);let R=1+1.25*(S*w+A*b);R<u&&(s=d,u=R,l=y.candidate)}}else{for(let v=0;v<ve;v++){let g=be[v];g.count=0,g.candidate=m+x+v*x;let y=g.bounds;for(let w=0;w<3;w++)y[w]=1/0,y[w+3]=-1/0}for(let v=f;v<n;v+=6){let g=~~((r[v+2*d]-m)/x);g>=ve&&(g=ve-1);let y=be[g];y.count++,gt(v,r,y.bounds)}let h=be[ve-1];Xr(h.bounds,h.rightCacheBounds);for(let v=ve-2;v>=0;v--){let g=be[v],y=be[v+1];Qr(g.bounds,y.rightCacheBounds,g.rightCacheBounds)}let p=0;for(let v=0;v<ve-1;v++){let g=be[v],y=g.count,w=g.bounds,b=be[v+1].rightCacheBounds;y!==0&&(p===0?Xr(w,vt):Qr(w,vt,vt)),p+=y;let M=0,T=0;p!==0&&(M=Qe(vt)/c);let S=o-p;S!==0&&(T=Qe(b)/c);let A=1+1.25*(M*p+T*S);A<u&&(s=d,u=A,l=g.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${i} used.`);return{axis:s,pos:l}}function Ka(e,t,r,a){let o=0;for(let i=t,s=t+r;i<s;i++)o+=e[i*6+a*2];return o/r}var $t=class{constructor(){this.boundingData=new Float32Array(6)}};function Za(e,t,r,a,o,i){let s=a,l=a+o-1,c=i.pos,u=i.axis*2;for(;;){for(;s<=l&&r[s*6+u]<c;)s++;for(;s<=l&&r[l*6+u]>=c;)l--;if(s<l){for(let f=0;f<3;f++){let n=t[s*3+f];t[s*3+f]=t[l*3+f],t[l*3+f]=n}for(let f=0;f<6;f++){let n=r[s*6+f];r[s*6+f]=r[l*6+f],r[l*6+f]=n}s++,l--}else return s}}function Ja(e,t,r,a,o,i){let s=a,l=a+o-1,c=i.pos,u=i.axis*2;for(;;){for(;s<=l&&r[s*6+u]<c;)s++;for(;s<=l&&r[l*6+u]>=c;)l--;if(s<l){let f=e[s];e[s]=e[l],e[l]=f;for(let n=0;n<6;n++){let d=r[s*6+n];r[s*6+n]=r[l*6+n],r[l*6+n]=d}s++,l--}else return s}}function Y(e,t){return t[e+15]===65535}function Z(e,t){return t[e+6]}function te(e,t){return t[e+14]}function se(e){return e+8}function re(e,t){return t[e+6]}function cr(e,t){return t[e+7]}var ca,rt,Ft,ua,ei=Math.pow(2,32);function er(e){return"count"in e?1:1+er(e.left)+er(e.right)}function ti(e,t,r){return ca=new Float32Array(r),rt=new Uint32Array(r),Ft=new Uint16Array(r),ua=new Uint8Array(r),tr(e,t)}function tr(e,t){let r=e/4,a=e/2,o="count"in t,i=t.boundingData;for(let s=0;s<6;s++)ca[r+s]=i[s];if(o)if(t.buffer){let s=t.buffer;ua.set(new Uint8Array(s),e);for(let l=e,c=e+s.byteLength;l<c;l+=32){let u=l/2;Y(u,Ft)||(rt[l/4+6]+=r)}return e+s.byteLength}else{let s=t.offset,l=t.count;return rt[r+6]=s,Ft[a+14]=l,Ft[a+15]=65535,e+32}else{let s=t.left,l=t.right,c=t.splitAxis,u;if(u=tr(e+32,s),u/4>ei)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return rt[r+6]=u/4,u=tr(u,l),rt[r+7]=c,u}}function ri(e,t){let r=(e.index?e.index.count:e.attributes.position.count)/3,a=r>2**16,o=a?4:2,i=t?new SharedArrayBuffer(r*o):new ArrayBuffer(r*o),s=a?new Uint32Array(i):new Uint16Array(i);for(let l=0,c=s.length;l<c;l++)s[l]=l;return s}function ai(e,t,r,a,o){let{maxDepth:i,verbose:s,maxLeafTris:l,strategy:c,onProgress:u,indirect:f}=o,n=e._indirectBuffer,d=e.geometry,m=d.index?d.index.array:null,x=f?Ja:Za,h=Ge(d),p=new Float32Array(6),v=!1,g=new $t;return qt(t,r,a,g.boundingData,p),w(g,r,a,p),g;function y(b){u&&u(b/h)}function w(b,M,T,S=null,A=0){if(!v&&A>=i&&(v=!0,s&&(console.warn(`MeshBVH: Max depth of ${i} reached when generating BVH. Consider increasing maxDepth.`),console.warn(d))),T<=l||A>=i)return y(M+T),b.offset=M,b.count=T,b;let R=Qa(b.boundingData,S,t,M,T,c);if(R.axis===-1)return y(M+T),b.offset=M,b.count=T,b;let P=x(n,m,t,M,T,R);if(P===M||P===M+T)y(M+T),b.offset=M,b.count=T;else{b.splitAxis=R.axis;let _=new $t,F=M,B=P-M;b.left=_,qt(t,F,B,_.boundingData,p),w(_,F,B,p,A+1);let O=new $t,L=P,de=T-B;b.right=O,qt(t,L,de,O.boundingData,p),w(O,L,de,p,A+1)}return b}}function ii(e,t){let r=e.geometry;t.indirect&&(e._indirectBuffer=ri(r,t.useSharedArrayBuffer),ja(r)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),e._indirectBuffer||$a(r,t);let a=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,o=Ya(r),i=t.indirect?na(r):la(r);e._roots=i.map(s=>{let l=ai(e,o,s.offset,s.count,t),c=er(l),u=new a(32*c);return ti(0,l,u),u})}var pe=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let r=1/0,a=-1/0;for(let o=0,i=e.length;o<i;o++){let s=e[o][t];r=s<r?s:r,a=s>a?s:a}this.min=r,this.max=a}setFromPoints(e,t){let r=1/0,a=-1/0;for(let o=0,i=t.length;o<i;o++){let s=t[o],l=e.dot(s);r=l<r?l:r,a=l>a?l:a}this.min=r,this.max=a}isSeparated(e){return this.min>e.max||e.min>this.max}};pe.prototype.setFromBox=(function(){let e=new I;return function(t,r){let a=r.min,o=r.max,i=1/0,s=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){e.x=a.x*l+o.x*(1-l),e.y=a.y*c+o.y*(1-c),e.z=a.z*u+o.z*(1-u);let f=t.dot(e);i=Math.min(f,i),s=Math.max(f,s)}this.min=i,this.max=s}})();var Us=(function(){let e=new pe;return function(t,r){let a=t.points,o=t.satAxes,i=t.satBounds,s=r.points,l=r.satAxes,c=r.satBounds;for(let u=0;u<3;u++){let f=i[u],n=o[u];if(e.setFromPoints(n,s),f.isSeparated(e))return!1}for(let u=0;u<3;u++){let f=c[u],n=l[u];if(e.setFromPoints(n,a),f.isSeparated(e))return!1}}})(),oi=(function(){let e=new I,t=new I,r=new I;return function(a,o,i){let s=a.start,l=e,c=o.start,u=t;r.subVectors(s,c),e.subVectors(a.end,a.start),t.subVectors(o.end,o.start);let f=r.dot(u),n=u.dot(l),d=u.dot(u),m=r.dot(l),x=l.dot(l)*d-n*n,h,p;x!==0?h=(f*n-m*d)/x:h=0,p=(f+h*n)/d,i.x=h,i.y=p}})(),ur=(function(){let e=new N,t=new I,r=new I;return function(a,o,i,s){oi(a,o,e);let l=e.x,c=e.y;if(l>=0&&l<=1&&c>=0&&c<=1){a.at(l,i),o.at(c,s);return}else if(l>=0&&l<=1){c<0?o.at(0,s):o.at(1,s),a.closestPointToPoint(s,!0,i);return}else if(c>=0&&c<=1){l<0?a.at(0,i):a.at(1,i),o.closestPointToPoint(i,!0,s);return}else{let u;l<0?u=a.start:u=a.end;let f;c<0?f=o.start:f=o.end;let n=t,d=r;if(a.closestPointToPoint(f,!0,t),o.closestPointToPoint(u,!0,r),n.distanceToSquared(f)<=d.distanceToSquared(u)){i.copy(n),s.copy(f);return}else{i.copy(u),s.copy(d);return}}}})(),si=(function(){let e=new I,t=new I,r=new pt,a=new oe;return function(o,i){let{radius:s,center:l}=o,{a:c,b:u,c:f}=i;if(a.start=c,a.end=u,a.closestPointToPoint(l,!0,e).distanceTo(l)<=s||(a.start=c,a.end=f,a.closestPointToPoint(l,!0,e).distanceTo(l)<=s)||(a.start=u,a.end=f,a.closestPointToPoint(l,!0,e).distanceTo(l)<=s))return!0;let n=i.getPlane(r);if(Math.abs(n.distanceToPoint(l))<=s){let d=n.projectPoint(l,t);if(i.containsPoint(d))return!0}return!1}})(),ni=1e-15;function jt(e){return Math.abs(e)<ni}var fe=class extends xe{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new pe),this.points=[this.a,this.b,this.c],this.sphere=new Nr,this.plane=new pt,this.needsUpdate=!0}intersectsSphere(e){return si(e,this)}update(){let e=this.a,t=this.b,r=this.c,a=this.points,o=this.satAxes,i=this.satBounds,s=o[0],l=i[0];this.getNormal(s),l.setFromPoints(s,a);let c=o[1],u=i[1];c.subVectors(e,t),u.setFromPoints(c,a);let f=o[2],n=i[2];f.subVectors(t,r),n.setFromPoints(f,a);let d=o[3],m=i[3];d.subVectors(r,e),m.setFromPoints(d,a),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(s,e),this.needsUpdate=!1}};fe.prototype.closestPointToSegment=(function(){let e=new I,t=new I,r=new oe;return function(a,o=null,i=null){let{start:s,end:l}=a,c=this.points,u,f=1/0;for(let n=0;n<3;n++){let d=(n+1)%3;r.start.copy(c[n]),r.end.copy(c[d]),ur(r,a,e,t),u=e.distanceToSquared(t),u<f&&(f=u,o&&o.copy(e),i&&i.copy(t))}return this.closestPointToPoint(s,e),u=s.distanceToSquared(e),u<f&&(f=u,o&&o.copy(e),i&&i.copy(s)),this.closestPointToPoint(l,e),u=l.distanceToSquared(e),u<f&&(f=u,o&&o.copy(e),i&&i.copy(l)),Math.sqrt(f)}})();fe.prototype.intersectsTriangle=(function(){let e=new fe,t=new Array(3),r=new Array(3),a=new pe,o=new pe,i=new I,s=new I,l=new I,c=new I,u=new I,f=new oe,n=new oe,d=new oe,m=new I;function x(h,p,v){let g=h.points,y=0,w=-1;for(let b=0;b<3;b++){let{start:M,end:T}=f;M.copy(g[b]),T.copy(g[(b+1)%3]),f.delta(s);let S=jt(p.distanceToPoint(M));if(jt(p.normal.dot(s))&&S){v.copy(f),y=2;break}let A=p.intersectLine(f,m);if(!A&&S&&m.copy(M),(A||S)&&!jt(m.distanceTo(T))){if(y<=1)(y===1?v.start:v.end).copy(m),S&&(w=y);else if(y>=2){(w===1?v.start:v.end).copy(m),y=2;break}if(y++,y===2&&w===-1)break}}return y}return function(h,p=null,v=!1){this.needsUpdate&&this.update(),h.isExtendedTriangle?h.needsUpdate&&h.update():(e.copy(h),e.update(),h=e);let g=this.plane,y=h.plane;if(Math.abs(g.normal.dot(y.normal))>1-1e-10){let w=this.satBounds,b=this.satAxes;r[0]=h.a,r[1]=h.b,r[2]=h.c;for(let S=0;S<4;S++){let A=w[S],R=b[S];if(a.setFromPoints(R,r),A.isSeparated(a))return!1}let M=h.satBounds,T=h.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let S=0;S<4;S++){let A=M[S],R=T[S];if(a.setFromPoints(R,t),A.isSeparated(a))return!1}for(let S=0;S<4;S++){let A=b[S];for(let R=0;R<4;R++){let P=T[R];if(i.crossVectors(A,P),a.setFromPoints(i,t),o.setFromPoints(i,r),a.isSeparated(o))return!1}}return p&&(v||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let w=x(this,y,n);if(w===1&&h.containsPoint(n.end))return p&&(p.start.copy(n.end),p.end.copy(n.end)),!0;if(w!==2)return!1;let b=x(h,g,d);if(b===1&&this.containsPoint(d.end))return p&&(p.start.copy(d.end),p.end.copy(d.end)),!0;if(b!==2)return!1;if(n.delta(l),d.delta(c),l.dot(c)<0){let _=d.start;d.start=d.end,d.end=_}let M=n.start.dot(l),T=n.end.dot(l),S=d.start.dot(l),A=d.end.dot(l),R=T<S,P=M<A;return M!==A&&S!==T&&R===P?!1:(p&&(u.subVectors(n.start,d.start),u.dot(l)>0?p.start.copy(n.start):p.start.copy(d.start),u.subVectors(n.end,d.end),u.dot(l)<0?p.end.copy(n.end):p.end.copy(d.end)),!0)}}})();fe.prototype.distanceToPoint=(function(){let e=new I;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})();fe.prototype.distanceToTriangle=(function(){let e=new I,t=new I,r=["a","b","c"],a=new oe,o=new oe;return function(i,s=null,l=null){let c=s||l?a:null;if(this.intersectsTriangle(i,c))return(s||l)&&(s&&c.getCenter(s),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let n,d=r[f],m=i[d];this.closestPointToPoint(m,e),n=m.distanceToSquared(e),n<u&&(u=n,s&&s.copy(e),l&&l.copy(m));let x=this[d];i.closestPointToPoint(x,e),n=x.distanceToSquared(e),n<u&&(u=n,s&&s.copy(x),l&&l.copy(e))}for(let f=0;f<3;f++){let n=r[f],d=r[(f+1)%3];a.set(this[n],this[d]);for(let m=0;m<3;m++){let x=r[m],h=r[(m+1)%3];o.set(i[x],i[h]),ur(a,o,e,t);let p=e.distanceToSquared(t);p<u&&(u=p,s&&s.copy(e),l&&l.copy(t))}}return Math.sqrt(u)}})();var X=class{constructor(e,t,r){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new z,this.invMatrix=new z,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new pe),this.alignedSatBounds=new Array(3).fill().map(()=>new pe),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),r&&this.matrix.copy(r)}set(e,t,r){this.min.copy(e),this.max.copy(t),this.matrix.copy(r),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};X.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,r=this.max,a=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let n=1*c|2*u|4*f,d=a[n];d.x=c?r.x:t.x,d.y=u?r.y:t.y,d.z=f?r.z:t.z,d.applyMatrix4(e)}let o=this.satBounds,i=this.satAxes,s=a[0];for(let c=0;c<3;c++){let u=i[c],f=o[c],n=1<<c,d=a[n];u.subVectors(s,d),f.setFromPoints(u,a)}let l=this.alignedSatBounds;l[0].setFromPointsField(a,"x"),l[1].setFromPointsField(a,"y"),l[2].setFromPointsField(a,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();X.prototype.intersectsBox=(function(){let e=new pe;return function(t){this.needsUpdate&&this.update();let r=t.min,a=t.max,o=this.satBounds,i=this.satAxes,s=this.alignedSatBounds;if(e.min=r.x,e.max=a.x,s[0].isSeparated(e)||(e.min=r.y,e.max=a.y,s[1].isSeparated(e))||(e.min=r.z,e.max=a.z,s[2].isSeparated(e)))return!1;for(let l=0;l<3;l++){let c=i[l],u=o[l];if(e.setFromBox(c,t),u.isSeparated(e))return!1}return!0}})();X.prototype.intersectsTriangle=(function(){let e=new fe,t=new Array(3),r=new pe,a=new pe,o=new I;return function(i){this.needsUpdate&&this.update(),i.isExtendedTriangle?i.needsUpdate&&i.update():(e.copy(i),e.update(),i=e);let s=this.satBounds,l=this.satAxes;t[0]=i.a,t[1]=i.b,t[2]=i.c;for(let n=0;n<3;n++){let d=s[n],m=l[n];if(r.setFromPoints(m,t),d.isSeparated(r))return!1}let c=i.satBounds,u=i.satAxes,f=this.points;for(let n=0;n<3;n++){let d=c[n],m=u[n];if(r.setFromPoints(m,f),d.isSeparated(r))return!1}for(let n=0;n<3;n++){let d=l[n];for(let m=0;m<4;m++){let x=u[m];if(o.crossVectors(d,x),r.setFromPoints(o,t),a.setFromPoints(o,f),r.isSeparated(a))return!1}}return!0}})();X.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();X.prototype.distanceToPoint=(function(){let e=new I;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})();X.prototype.distanceToBox=(function(){let e=["x","y","z"],t=new Array(12).fill().map(()=>new oe),r=new Array(12).fill().map(()=>new oe),a=new I,o=new I;return function(i,s=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(i))return(l||c)&&(i.getCenter(o),this.closestPointToPoint(o,a),i.closestPointToPoint(a,o),l&&l.copy(a),c&&c.copy(o)),0;let u=s*s,f=i.min,n=i.max,d=this.points,m=1/0;for(let h=0;h<8;h++){let p=d[h];o.copy(p).clamp(f,n);let v=p.distanceToSquared(o);if(v<m&&(m=v,l&&l.copy(p),c&&c.copy(o),v<u))return Math.sqrt(v)}let x=0;for(let h=0;h<3;h++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let g=(h+1)%3,y=(h+2)%3,w=p<<g|v<<y,b=1<<h|p<<g|v<<y,M=d[w],T=d[b];t[x].set(M,T);let S=e[h],A=e[g],R=e[y],P=r[x],_=P.start,F=P.end;_[S]=f[S],_[A]=p?f[A]:n[A],_[R]=v?f[R]:n[A],F[S]=n[S],F[A]=p?f[A]:n[A],F[R]=v?f[R]:n[A],x++}for(let h=0;h<=1;h++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){o.x=h?n.x:f.x,o.y=p?n.y:f.y,o.z=v?n.z:f.z,this.closestPointToPoint(o,a);let g=o.distanceToSquared(a);if(g<m&&(m=g,l&&l.copy(a),c&&c.copy(o),g<u))return Math.sqrt(g)}for(let h=0;h<12;h++){let p=t[h];for(let v=0;v<12;v++){let g=r[v];ur(p,g,a,o);let y=a.distanceToSquared(o);if(y<m&&(m=y,l&&l.copy(a),c&&c.copy(o),y<u))return Math.sqrt(y)}}return Math.sqrt(m)}})();var fr=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},li=class extends fr{constructor(){super(()=>new fe)}},ne=new li,ci=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=r=>{t&&e.push(t),t=r,this.float32Array=new Float32Array(r),this.uint16Array=new Uint16Array(r),this.uint32Array=new Uint32Array(r)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},k=new ci,Te,Ve,De=[],xt=new fr(()=>new V);function ui(e,t,r,a,o,i){Te=xt.getPrimitive(),Ve=xt.getPrimitive(),De.push(Te,Ve),k.setBuffer(e._roots[t]);let s=rr(0,e.geometry,r,a,o,i);k.clearBuffer(),xt.releasePrimitive(Te),xt.releasePrimitive(Ve),De.pop(),De.pop();let l=De.length;return l>0&&(Ve=De[l-1],Te=De[l-2]),s}function rr(e,t,r,a,o=null,i=0,s=0){let{float32Array:l,uint16Array:c,uint32Array:u}=k,f=e*2;if(Y(f,c)){let n=Z(e,u),d=te(f,c);return W(e,l,Te),a(n,d,!1,s,i+e,Te)}else{let n=function(P){let{uint16Array:_,uint32Array:F}=k,B=P*2;for(;!Y(B,_);)P=se(P),B=P*2;return Z(P,F)},d=function(P){let{uint16Array:_,uint32Array:F}=k,B=P*2;for(;!Y(B,_);)P=re(P,F),B=P*2;return Z(P,F)+te(B,_)},m=se(e),x=re(e,u),h=m,p=x,v,g,y,w;if(o&&(y=Te,w=Ve,W(h,l,y),W(p,l,w),v=o(y),g=o(w),g<v)){h=x,p=m;let P=v;v=g,g=P,y=w}y||(y=Te,W(h,l,y));let b=Y(h*2,c),M=r(y,b,v,s+1,i+h),T;if(M===2){let P=n(h),_=d(h)-P;T=a(P,_,!0,s+1,i+h,y)}else T=M&&rr(h,t,r,a,o,i,s+1);if(T)return!0;w=Ve,W(p,l,w);let S=Y(p*2,c),A=r(w,S,g,s+1,i+p),R;if(A===2){let P=n(p),_=d(p)-P;R=a(P,_,!0,s+1,i+p,w)}else R=A&&rr(p,t,r,a,o,i,s+1);return!!R}}var Ke=new I,Yt=new I;function fi(e,t,r={},a=0,o=1/0){let i=a*a,s=o*o,l=1/0,c=null;if(e.shapecast({boundsTraverseOrder:f=>(Ke.copy(t).clamp(f.min,f.max),Ke.distanceToSquared(t)),intersectsBounds:(f,n,d)=>d<l&&d<s,intersectsTriangle:(f,n)=>{f.closestPointToPoint(t,Ke);let d=t.distanceToSquared(Ke);return d<l&&(Yt.copy(Ke),l=d,c=n),d<i}}),l===1/0)return null;let u=Math.sqrt(l);return r.point?r.point.copy(Yt):r.point=Yt.clone(),r.distance=u,r.faceIndex=c,r}var Ce=new I,Ee=new I,ze=new I,yt=new N,bt=new N,wt=new N,Kr=new I,Zr=new I,Jr=new I,Tt=new I;function hi(e,t,r,a,o,i){let s;return i===nt?s=e.intersectTriangle(a,r,t,!0,o):s=e.intersectTriangle(t,r,a,i!==lt,o),s===null?null:{distance:e.origin.distanceTo(o),point:o.clone()}}function di(e,t,r,a,o,i,s,l,c){Ce.fromBufferAttribute(t,i),Ee.fromBufferAttribute(t,s),ze.fromBufferAttribute(t,l);let u=hi(e,Ce,Ee,ze,Tt,c);if(u){a&&(yt.fromBufferAttribute(a,i),bt.fromBufferAttribute(a,s),wt.fromBufferAttribute(a,l),u.uv=xe.getInterpolation(Tt,Ce,Ee,ze,yt,bt,wt,new N)),o&&(yt.fromBufferAttribute(o,i),bt.fromBufferAttribute(o,s),wt.fromBufferAttribute(o,l),u.uv1=xe.getInterpolation(Tt,Ce,Ee,ze,yt,bt,wt,new N)),r&&(Kr.fromBufferAttribute(r,i),Zr.fromBufferAttribute(r,s),Jr.fromBufferAttribute(r,l),u.normal=xe.getInterpolation(Tt,Ce,Ee,ze,Kr,Zr,Jr,new I),u.normal.dot(e.direction)>0&&u.normal.multiplyScalar(-1));let f={a:i,b:s,c:l,normal:new I,materialIndex:0};xe.getNormal(Ce,Ee,ze,f.normal),u.face=f,u.faceIndex=i}return u}function Dt(e,t,r,a,o){let i=a*3,s=i+0,l=i+1,c=i+2,u=e.index;e.index&&(s=u.getX(s),l=u.getX(l),c=u.getX(c));let{position:f,normal:n,uv:d,uv1:m}=e.attributes,x=di(r,f,n,d,m,s,l,c,t);return x?(x.faceIndex=a,o&&o.push(x),x):null}function G(e,t,r,a){let o=e.a,i=e.b,s=e.c,l=t,c=t+1,u=t+2;r&&(l=r.getX(l),c=r.getX(c),u=r.getX(u)),o.x=a.getX(l),o.y=a.getY(l),o.z=a.getZ(l),i.x=a.getX(c),i.y=a.getY(c),i.z=a.getZ(c),s.x=a.getX(u),s.y=a.getY(u),s.z=a.getZ(u)}var Ys=new I,Xs=new I,Qs=new I,Ks=new N,Zs=new N,Js=new N;function mi(e,t,r,a,o,i){let{geometry:s,_indirectBuffer:l}=e;for(let c=a,u=a+o;c<u;c++)Dt(s,t,r,c,i)}function pi(e,t,r,a,o){let{geometry:i,_indirectBuffer:s}=e,l=1/0,c=null;for(let u=a,f=a+o;u<f;u++){let n;n=Dt(i,t,r,u),n&&n.distance<l&&(c=n,l=n.distance)}return c}function gi(e,t,r,a,o,i,s){let{geometry:l}=r,{index:c}=l,u=l.attributes.position;for(let f=e,n=t+e;f<n;f++){let d;if(d=f,G(s,d*3,c,u),s.needsUpdate=!0,a(s,d,o,i))return!0}return!1}function vi(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let r=e.geometry,a=r.index?r.index.array:null,o=r.attributes.position,i,s,l,c,u=0,f=e._roots;for(let d=0,m=f.length;d<m;d++)i=f[d],s=new Uint32Array(i),l=new Uint16Array(i),c=new Float32Array(i),n(0,u),u+=i.byteLength;function n(d,m,x=!1){let h=d*2;if(l[h+15]===65535){let p=s[d+6],v=l[h+14],g=1/0,y=1/0,w=1/0,b=-1/0,M=-1/0,T=-1/0;for(let S=3*p,A=3*(p+v);S<A;S++){let R=a[S],P=o.getX(R),_=o.getY(R),F=o.getZ(R);P<g&&(g=P),P>b&&(b=P),_<y&&(y=_),_>M&&(M=_),F<w&&(w=F),F>T&&(T=F)}return c[d+0]!==g||c[d+1]!==y||c[d+2]!==w||c[d+3]!==b||c[d+4]!==M||c[d+5]!==T?(c[d+0]=g,c[d+1]=y,c[d+2]=w,c[d+3]=b,c[d+4]=M,c[d+5]=T,!0):!1}else{let p=d+8,v=s[d+6],g=p+m,y=v+m,w=x,b=!1,M=!1;t?w||(b=t.has(g),M=t.has(y),w=!b&&!M):(b=!0,M=!0);let T=w||b,S=w||M,A=!1;T&&(A=n(p,m,w));let R=!1;S&&(R=n(v,m,w));let P=A||R;if(P)for(let _=0;_<3;_++){let F=p+_,B=v+_,O=c[F],L=c[F+3],de=c[B],ge=c[B+3];c[d+_]=O<de?O:de,c[d+_+3]=L>ge?L:ge}return P}}}function Se(e,t,r){let a,o,i,s,l,c,u=1/r.direction.x,f=1/r.direction.y,n=1/r.direction.z,d=r.origin.x,m=r.origin.y,x=r.origin.z,h=t[e],p=t[e+3],v=t[e+1],g=t[e+3+1],y=t[e+2],w=t[e+3+2];return u>=0?(a=(h-d)*u,o=(p-d)*u):(a=(p-d)*u,o=(h-d)*u),f>=0?(i=(v-m)*f,s=(g-m)*f):(i=(g-m)*f,s=(v-m)*f),!(a>s||i>o||((i>a||isNaN(a))&&(a=i),(s<o||isNaN(o))&&(o=s),n>=0?(l=(y-x)*n,c=(w-x)*n):(l=(w-x)*n,c=(y-x)*n),a>c||l>o)||((c<o||o!==o)&&(o=c),o<0))}function xi(e,t,r,a,o,i){let{geometry:s,_indirectBuffer:l}=e;for(let c=a,u=a+o;c<u;c++){let f=l?l[c]:c;Dt(s,t,r,f,i)}}function yi(e,t,r,a,o){let{geometry:i,_indirectBuffer:s}=e,l=1/0,c=null;for(let u=a,f=a+o;u<f;u++){let n;n=Dt(i,t,r,s?s[u]:u),n&&n.distance<l&&(c=n,l=n.distance)}return c}function bi(e,t,r,a,o,i,s){let{geometry:l}=r,{index:c}=l,u=l.attributes.position;for(let f=e,n=t+e;f<n;f++){let d;if(d=r.resolveTriangleIndex(f),G(s,d*3,c,u),s.needsUpdate=!0,a(s,d,o,i))return!0}return!1}function wi(e,t,r,a,o){k.setBuffer(e._roots[t]),ar(0,e,r,a,o),k.clearBuffer()}function ar(e,t,r,a,o){let{float32Array:i,uint16Array:s,uint32Array:l}=k,c=e*2;if(Y(c,s)){let u=Z(e,l),f=te(c,s);mi(t,r,a,u,f,o)}else{let u=se(e);Se(u,i,a)&&ar(u,t,r,a,o);let f=re(e,l);Se(f,i,a)&&ar(f,t,r,a,o)}}var Ti=["x","y","z"];function Si(e,t,r,a){k.setBuffer(e._roots[t]);let o=ir(0,e,r,a);return k.clearBuffer(),o}function ir(e,t,r,a){let{float32Array:o,uint16Array:i,uint32Array:s}=k,l=e*2;if(Y(l,i)){let c=Z(e,s),u=te(l,i);return pi(t,r,a,c,u)}else{let c=cr(e,s),u=Ti[c],f=a.direction[u]>=0,n,d;f?(n=se(e),d=re(e,s)):(n=re(e,s),d=se(e));let m=Se(n,o,a)?ir(n,t,r,a):null;if(m){let h=m.point[u];if(f?h<=o[d+c]:h>=o[d+c+3])return m}let x=Se(d,o,a)?ir(d,t,r,a):null;return m&&x?m.distance<=x.distance?m:x:m||x||null}}var St=new V,ke=new fe,Ne=new fe,Ze=new z,ea=new X,Mt=new X;function Mi(e,t,r,a){k.setBuffer(e._roots[t]);let o=or(0,e,r,a);return k.clearBuffer(),o}function or(e,t,r,a,o=null){let{float32Array:i,uint16Array:s,uint32Array:l}=k,c=e*2;if(o===null&&(r.boundingBox||r.computeBoundingBox(),ea.set(r.boundingBox.min,r.boundingBox.max,a),o=ea),Y(c,s)){let u=t.geometry,f=u.index,n=u.attributes.position,d=r.index,m=r.attributes.position,x=Z(e,l),h=te(c,s);if(Ze.copy(a).invert(),r.boundsTree)return W(e,i,Mt),Mt.matrix.copy(Ze),Mt.needsUpdate=!0,r.boundsTree.shapecast({intersectsBounds:p=>Mt.intersectsBox(p),intersectsTriangle:p=>{p.a.applyMatrix4(a),p.b.applyMatrix4(a),p.c.applyMatrix4(a),p.needsUpdate=!0;for(let v=x*3,g=(h+x)*3;v<g;v+=3)if(G(Ne,v,f,n),Ne.needsUpdate=!0,p.intersectsTriangle(Ne))return!0;return!1}});for(let p=x*3,v=(h+x)*3;p<v;p+=3){G(ke,p,f,n),ke.a.applyMatrix4(Ze),ke.b.applyMatrix4(Ze),ke.c.applyMatrix4(Ze),ke.needsUpdate=!0;for(let g=0,y=d.count;g<y;g+=3)if(G(Ne,g,d,m),Ne.needsUpdate=!0,ke.intersectsTriangle(Ne))return!0}}else{let u=e+8,f=l[e+6];return W(u,i,St),!!(o.intersectsBox(St)&&or(u,t,r,a,o)||(W(f,i,St),o.intersectsBox(St)&&or(f,t,r,a,o)))}}var At=new z,Xt=new X,Je=new X,Ai=new I,Ii=new I,_i=new I,Ri=new I;function Pi(e,t,r,a={},o={},i=0,s=1/0){t.boundingBox||t.computeBoundingBox(),Xt.set(t.boundingBox.min,t.boundingBox.max,r),Xt.needsUpdate=!0;let l=e.geometry,c=l.attributes.position,u=l.index,f=t.attributes.position,n=t.index,d=ne.getPrimitive(),m=ne.getPrimitive(),x=Ai,h=Ii,p=null,v=null;o&&(p=_i,v=Ri);let g=1/0,y=null,w=null;return At.copy(r).invert(),Je.matrix.copy(At),e.shapecast({boundsTraverseOrder:b=>Xt.distanceToBox(b),intersectsBounds:(b,M,T)=>T<g&&T<s?(M&&(Je.min.copy(b.min),Je.max.copy(b.max),Je.needsUpdate=!0),!0):!1,intersectsRange:(b,M)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:T=>Je.distanceToBox(T),intersectsBounds:(T,S,A)=>A<g&&A<s,intersectsRange:(T,S)=>{for(let A=T,R=T+S;A<R;A++){G(m,3*A,n,f),m.a.applyMatrix4(r),m.b.applyMatrix4(r),m.c.applyMatrix4(r),m.needsUpdate=!0;for(let P=b,_=b+M;P<_;P++){G(d,3*P,u,c),d.needsUpdate=!0;let F=d.distanceToTriangle(m,x,p);if(F<g&&(h.copy(x),v&&v.copy(p),g=F,y=P,w=A),F<i)return!0}}}});{let T=Ge(t);for(let S=0,A=T;S<A;S++){G(m,3*S,n,f),m.a.applyMatrix4(r),m.b.applyMatrix4(r),m.c.applyMatrix4(r),m.needsUpdate=!0;for(let R=b,P=b+M;R<P;R++){G(d,3*R,u,c),d.needsUpdate=!0;let _=d.distanceToTriangle(m,x,p);if(_<g&&(h.copy(x),v&&v.copy(p),g=_,y=R,w=S),_<i)return!0}}}}}),ne.releasePrimitive(d),ne.releasePrimitive(m),g===1/0?null:(a.point?a.point.copy(h):a.point=h.clone(),a.distance=g,a.faceIndex=y,o&&(o.point?o.point.copy(v):o.point=v.clone(),o.point.applyMatrix4(At),h.applyMatrix4(At),o.distance=h.sub(o.point).length(),o.faceIndex=w),a)}function Fi(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let r=e.geometry,a=r.index?r.index.array:null,o=r.attributes.position,i,s,l,c,u=0,f=e._roots;for(let d=0,m=f.length;d<m;d++)i=f[d],s=new Uint32Array(i),l=new Uint16Array(i),c=new Float32Array(i),n(0,u),u+=i.byteLength;function n(d,m,x=!1){let h=d*2;if(l[h+15]===65535){let p=s[d+6],v=l[h+14],g=1/0,y=1/0,w=1/0,b=-1/0,M=-1/0,T=-1/0;for(let S=p,A=p+v;S<A;S++){let R=3*e.resolveTriangleIndex(S);for(let P=0;P<3;P++){let _=R+P;_=a?a[_]:_;let F=o.getX(_),B=o.getY(_),O=o.getZ(_);F<g&&(g=F),F>b&&(b=F),B<y&&(y=B),B>M&&(M=B),O<w&&(w=O),O>T&&(T=O)}}return c[d+0]!==g||c[d+1]!==y||c[d+2]!==w||c[d+3]!==b||c[d+4]!==M||c[d+5]!==T?(c[d+0]=g,c[d+1]=y,c[d+2]=w,c[d+3]=b,c[d+4]=M,c[d+5]=T,!0):!1}else{let p=d+8,v=s[d+6],g=p+m,y=v+m,w=x,b=!1,M=!1;t?w||(b=t.has(g),M=t.has(y),w=!b&&!M):(b=!0,M=!0);let T=w||b,S=w||M,A=!1;T&&(A=n(p,m,w));let R=!1;S&&(R=n(v,m,w));let P=A||R;if(P)for(let _=0;_<3;_++){let F=p+_,B=v+_,O=c[F],L=c[F+3],de=c[B],ge=c[B+3];c[d+_]=O<de?O:de,c[d+_+3]=L>ge?L:ge}return P}}}function Bi(e,t,r,a,o){k.setBuffer(e._roots[t]),sr(0,e,r,a,o),k.clearBuffer()}function sr(e,t,r,a,o){let{float32Array:i,uint16Array:s,uint32Array:l}=k,c=e*2;if(Y(c,s)){let u=Z(e,l),f=te(c,s);xi(t,r,a,u,f,o)}else{let u=se(e);Se(u,i,a)&&sr(u,t,r,a,o);let f=re(e,l);Se(f,i,a)&&sr(f,t,r,a,o)}}var Di=["x","y","z"];function Ci(e,t,r,a){k.setBuffer(e._roots[t]);let o=nr(0,e,r,a);return k.clearBuffer(),o}function nr(e,t,r,a){let{float32Array:o,uint16Array:i,uint32Array:s}=k,l=e*2;if(Y(l,i)){let c=Z(e,s),u=te(l,i);return yi(t,r,a,c,u)}else{let c=cr(e,s),u=Di[c],f=a.direction[u]>=0,n,d;f?(n=se(e),d=re(e,s)):(n=re(e,s),d=se(e));let m=Se(n,o,a)?nr(n,t,r,a):null;if(m){let h=m.point[u];if(f?h<=o[d+c]:h>=o[d+c+3])return m}let x=Se(d,o,a)?nr(d,t,r,a):null;return m&&x?m.distance<=x.distance?m:x:m||x||null}}var It=new V,Oe=new fe,He=new fe,et=new z,ta=new X,_t=new X;function Ei(e,t,r,a){k.setBuffer(e._roots[t]);let o=lr(0,e,r,a);return k.clearBuffer(),o}function lr(e,t,r,a,o=null){let{float32Array:i,uint16Array:s,uint32Array:l}=k,c=e*2;if(o===null&&(r.boundingBox||r.computeBoundingBox(),ta.set(r.boundingBox.min,r.boundingBox.max,a),o=ta),Y(c,s)){let u=t.geometry,f=u.index,n=u.attributes.position,d=r.index,m=r.attributes.position,x=Z(e,l),h=te(c,s);if(et.copy(a).invert(),r.boundsTree)return W(e,i,_t),_t.matrix.copy(et),_t.needsUpdate=!0,r.boundsTree.shapecast({intersectsBounds:p=>_t.intersectsBox(p),intersectsTriangle:p=>{p.a.applyMatrix4(a),p.b.applyMatrix4(a),p.c.applyMatrix4(a),p.needsUpdate=!0;for(let v=x,g=h+x;v<g;v++)if(G(He,3*t.resolveTriangleIndex(v),f,n),He.needsUpdate=!0,p.intersectsTriangle(He))return!0;return!1}});for(let p=x,v=h+x;p<v;p++){let g=t.resolveTriangleIndex(p);G(Oe,3*g,f,n),Oe.a.applyMatrix4(et),Oe.b.applyMatrix4(et),Oe.c.applyMatrix4(et),Oe.needsUpdate=!0;for(let y=0,w=d.count;y<w;y+=3)if(G(He,y,d,m),He.needsUpdate=!0,Oe.intersectsTriangle(He))return!0}}else{let u=e+8,f=l[e+6];return W(u,i,It),!!(o.intersectsBox(It)&&lr(u,t,r,a,o)||(W(f,i,It),o.intersectsBox(It)&&lr(f,t,r,a,o)))}}var Rt=new z,Qt=new X,tt=new X,zi=new I,ki=new I,Ni=new I,Oi=new I;function Hi(e,t,r,a={},o={},i=0,s=1/0){t.boundingBox||t.computeBoundingBox(),Qt.set(t.boundingBox.min,t.boundingBox.max,r),Qt.needsUpdate=!0;let l=e.geometry,c=l.attributes.position,u=l.index,f=t.attributes.position,n=t.index,d=ne.getPrimitive(),m=ne.getPrimitive(),x=zi,h=ki,p=null,v=null;o&&(p=Ni,v=Oi);let g=1/0,y=null,w=null;return Rt.copy(r).invert(),tt.matrix.copy(Rt),e.shapecast({boundsTraverseOrder:b=>Qt.distanceToBox(b),intersectsBounds:(b,M,T)=>T<g&&T<s?(M&&(tt.min.copy(b.min),tt.max.copy(b.max),tt.needsUpdate=!0),!0):!1,intersectsRange:(b,M)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:S=>tt.distanceToBox(S),intersectsBounds:(S,A,R)=>R<g&&R<s,intersectsRange:(S,A)=>{for(let R=S,P=S+A;R<P;R++){let _=T.resolveTriangleIndex(R);G(m,3*_,n,f),m.a.applyMatrix4(r),m.b.applyMatrix4(r),m.c.applyMatrix4(r),m.needsUpdate=!0;for(let F=b,B=b+M;F<B;F++){let O=e.resolveTriangleIndex(F);G(d,3*O,u,c),d.needsUpdate=!0;let L=d.distanceToTriangle(m,x,p);if(L<g&&(h.copy(x),v&&v.copy(p),g=L,y=F,w=R),L<i)return!0}}}})}else{let T=Ge(t);for(let S=0,A=T;S<A;S++){G(m,3*S,n,f),m.a.applyMatrix4(r),m.b.applyMatrix4(r),m.c.applyMatrix4(r),m.needsUpdate=!0;for(let R=b,P=b+M;R<P;R++){let _=e.resolveTriangleIndex(R);G(d,3*_,u,c),d.needsUpdate=!0;let F=d.distanceToTriangle(m,x,p);if(F<g&&(h.copy(x),v&&v.copy(p),g=F,y=R,w=S),F<i)return!0}}}}}),ne.releasePrimitive(d),ne.releasePrimitive(m),g===1/0?null:(a.point?a.point.copy(h):a.point=h.clone(),a.distance=g,a.faceIndex=y,o&&(o.point?o.point.copy(v):o.point=v.clone(),o.point.applyMatrix4(Rt),h.applyMatrix4(Rt),o.distance=h.sub(o.point).length(),o.faceIndex=w),a)}function Wi(){return typeof SharedArrayBuffer<"u"}var at=new k.constructor,Bt=new k.constructor,we=new fr(()=>new V),We=new V,Ue=new V,Kt=new V,Zt=new V,Jt=!1;function Ui(e,t,r,a){if(Jt)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Jt=!0;let o=e._roots,i=t._roots,s,l=0,c=0,u=new z().copy(r).invert();for(let f=0,n=o.length;f<n;f++){at.setBuffer(o[f]),c=0;let d=we.getPrimitive();W(0,at.float32Array,d),d.applyMatrix4(u);for(let m=0,x=i.length;m<x&&(Bt.setBuffer(i[f]),s=ue(0,0,r,u,a,l,c,0,0,d),Bt.clearBuffer(),c+=i[m].length,!s);m++);if(we.releasePrimitive(d),at.clearBuffer(),l+=o[f].length,s)break}return Jt=!1,s}function ue(e,t,r,a,o,i=0,s=0,l=0,c=0,u=null,f=!1){let n,d;f?(n=Bt,d=at):(n=at,d=Bt);let m=n.float32Array,x=n.uint32Array,h=n.uint16Array,p=d.float32Array,v=d.uint32Array,g=d.uint16Array,y=e*2,w=t*2,b=Y(y,h),M=Y(w,g),T=!1;if(M&&b)f?T=o(Z(t,v),te(t*2,g),Z(e,x),te(e*2,h),c,s+t,l,i+e):T=o(Z(e,x),te(e*2,h),Z(t,v),te(t*2,g),l,i+e,c,s+t);else if(M){let S=we.getPrimitive();W(t,p,S),S.applyMatrix4(r);let A=se(e),R=re(e,x);W(A,m,We),W(R,m,Ue);let P=S.intersectsBox(We),_=S.intersectsBox(Ue);T=P&&ue(t,A,a,r,o,s,i,c,l+1,S,!f)||_&&ue(t,R,a,r,o,s,i,c,l+1,S,!f),we.releasePrimitive(S)}else{let S=se(t),A=re(t,v);W(S,p,Kt),W(A,p,Zt);let R=u.intersectsBox(Kt),P=u.intersectsBox(Zt);if(R&&P)T=ue(e,S,r,a,o,i,s,l,c+1,u,f)||ue(e,A,r,a,o,i,s,l,c+1,u,f);else if(R)if(b)T=ue(e,S,r,a,o,i,s,l,c+1,u,f);else{let _=we.getPrimitive();_.copy(Kt).applyMatrix4(r);let F=se(e),B=re(e,x);W(F,m,We),W(B,m,Ue);let O=_.intersectsBox(We),L=_.intersectsBox(Ue);T=O&&ue(S,F,a,r,o,s,i,c,l+1,_,!f)||L&&ue(S,B,a,r,o,s,i,c,l+1,_,!f),we.releasePrimitive(_)}else if(P)if(b)T=ue(e,A,r,a,o,i,s,l,c+1,u,f);else{let _=we.getPrimitive();_.copy(Zt).applyMatrix4(r);let F=se(e),B=re(e,x);W(F,m,We),W(B,m,Ue);let O=_.intersectsBox(We),L=_.intersectsBox(Ue);T=O&&ue(A,F,a,r,o,s,i,c,l+1,_,!f)||L&&ue(A,B,a,r,o,s,i,c,l+1,_,!f),we.releasePrimitive(_)}}return T}var Pt=new X,ra=new V,Vi={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0},fa=class ha{static serialize(t,r={}){r={cloneBuffers:!0,...r};let a=t.geometry,o=t._roots,i=t._indirectBuffer,s=a.getIndex(),l;return r.cloneBuffers?l={roots:o.map(c=>c.slice()),index:s?s.array.slice():null,indirectBuffer:i?i.slice():null}:l={roots:o,index:s?s.array:null,indirectBuffer:i},l}static deserialize(t,r,a={}){a={setIndex:!0,indirect:!!t.indirectBuffer,...a};let{index:o,roots:i,indirectBuffer:s}=t,l=new ha(r,{...a,[Lt]:!0});if(l._roots=i,l._indirectBuffer=s||null,a.setIndex){let c=r.getIndex();if(c===null){let u=new U(t.index,1,!1);r.setIndex(u)}else c.array!==o&&(c.array.set(o),c.needsUpdate=!0)}return l}get indirect(){return!!this._indirectBuffer}constructor(t,r={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(r=Object.assign({...Vi,[Lt]:!1},r),r.useSharedArrayBuffer&&!Wi())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,r[Lt]||(ii(this,r),!t.boundingBox&&r.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new V)));let{_indirectBuffer:a}=this;this.resolveTriangleIndex=r.indirect?o=>a[o]:o=>o}refit(t=null){return(this.indirect?Fi:vi)(this,t)}traverse(t,r=0){let a=this._roots[r],o=new Uint32Array(a),i=new Uint16Array(a);s(0);function s(l,c=0){let u=l*2,f=i[u+15]===65535;if(f){let n=o[l+6],d=i[u+14];t(c,f,new Float32Array(a,l*4,6),n,d)}else{let n=l+8,d=o[l+6],m=o[l+7];t(c,f,new Float32Array(a,l*4,6),m)||(s(n,c+1),s(d,c+1))}}}raycast(t,r=Ye){let a=this._roots,o=this.geometry,i=[],s=r.isMaterial,l=Array.isArray(r),c=o.groups,u=s?r.side:r,f=this.indirect?Bi:wi;for(let n=0,d=a.length;n<d;n++){let m=l?r[c[n].materialIndex].side:u,x=i.length;if(f(this,n,m,t,i),l){let h=c[n].materialIndex;for(let p=x,v=i.length;p<v;p++)i[p].face.materialIndex=h}}return i}raycastFirst(t,r=Ye){let a=this._roots,o=this.geometry,i=r.isMaterial,s=Array.isArray(r),l=null,c=o.groups,u=i?r.side:r,f=this.indirect?Ci:Si;for(let n=0,d=a.length;n<d;n++){let m=s?r[c[n].materialIndex].side:u,x=f(this,n,m,t);x!=null&&(l==null||x.distance<l.distance)&&(l=x,s&&(x.face.materialIndex=c[n].materialIndex))}return l}intersectsGeometry(t,r){let a=!1,o=this._roots,i=this.indirect?Ei:Mi;for(let s=0,l=o.length;s<l&&(a=i(this,s,t,r),!a);s++);return a}shapecast(t){let r=ne.getPrimitive(),a=this.indirect?bi:gi,{boundsTraverseOrder:o,intersectsBounds:i,intersectsRange:s,intersectsTriangle:l}=t;if(s&&l){let n=s;s=(d,m,x,h,p)=>n(d,m,x,h,p)?!0:a(d,m,this,l,x,h,r)}else s||(l?s=(n,d,m,x)=>a(n,d,this,l,m,x,r):s=(n,d,m)=>m);let c=!1,u=0,f=this._roots;for(let n=0,d=f.length;n<d;n++){let m=f[n];if(c=ui(this,n,i,s,o,u),c)break;u+=m.byteLength}return ne.releasePrimitive(r),c}bvhcast(t,r,a){let{intersectsRanges:o,intersectsTriangles:i}=a,s=ne.getPrimitive(),l=this.geometry.index,c=this.geometry.attributes.position,u=this.indirect?x=>{let h=this.resolveTriangleIndex(x);G(s,h*3,l,c)}:x=>{G(s,x*3,l,c)},f=ne.getPrimitive(),n=t.geometry.index,d=t.geometry.attributes.position,m=t.indirect?x=>{let h=t.resolveTriangleIndex(x);G(f,h*3,n,d)}:x=>{G(f,x*3,n,d)};if(i){let x=(h,p,v,g,y,w,b,M)=>{for(let T=v,S=v+g;T<S;T++){m(T),f.a.applyMatrix4(r),f.b.applyMatrix4(r),f.c.applyMatrix4(r),f.needsUpdate=!0;for(let A=h,R=h+p;A<R;A++)if(u(A),s.needsUpdate=!0,i(s,f,A,T,y,w,b,M))return!0}return!1};if(o){let h=o;o=function(p,v,g,y,w,b,M,T){return h(p,v,g,y,w,b,M,T)?!0:x(p,v,g,y,w,b,M,T)}}else o=x}return Ui(this,t,r,o)}intersectsBox(t,r){return Pt.set(t.min,t.max,r),Pt.needsUpdate=!0,this.shapecast({intersectsBounds:a=>Pt.intersectsBox(a),intersectsTriangle:a=>Pt.intersectsTriangle(a)})}intersectsSphere(t){return this.shapecast({intersectsBounds:r=>t.intersectsBox(r),intersectsTriangle:r=>r.intersectsSphere(t)})}closestPointToGeometry(t,r,a={},o={},i=0,s=1/0){return(this.indirect?Hi:Pi)(this,t,r,a,o,i,s)}closestPointToPoint(t,r={},a=0,o=1/0){return fi(this,t,r,a,o)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(r=>{W(0,new Float32Array(r),ra),t.union(ra)}),t}},nn=new V;var cn=new V,un=new V,fn=new I;var dn=new Or,mn=new z,pn=Be.prototype.raycast;function Gi(e){switch(e){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function Li(e){switch(e){case 1:return Ae;case 2:return ft;case 3:return D;case 4:return D}}function aa(e){switch(e){case 1:return Dr;case 2:return ht;case 3:return dt;case 4:return dt}}var da=class extends H{constructor(){super(),this.minFilter=E,this.magFilter=E,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,r=e.itemSize,a=e.count;if(t!==null){if(r*a%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=a*r/t}let o=e.itemSize,i=e.count,s=e.normalized,l=e.array.constructor,c=l.BYTES_PER_ELEMENT,u=this._forcedType,f=o;if(u===null)switch(l){case Float32Array:u=C;break;case Uint8Array:case Uint16Array:case Uint32Array:u=Me;break;case Int8Array:case Int16Array:case Int32Array:u=ut;break}let n,d,m,x,h=Gi(o);switch(u){case C:m=1,d=Li(o),s&&c===1?(x=l,h+="8",l===Uint8Array?n=Xe:(n=Wt,h+="_SNORM")):(x=Float32Array,h+="32F",n=C);break;case ut:h+=c*8+"I",m=s?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=aa(o),c===1?(x=Int8Array,n=Wt):c===2?(x=Int16Array,n=Fr):(x=Int32Array,n=ut);break;case Me:h+=c*8+"UI",m=s?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=aa(o),c===1?(x=Uint8Array,n=Xe):c===2?(x=Uint16Array,n=Br):(x=Uint32Array,n=Me);break}f===3&&(d===D||d===dt)&&(f=4);let p=Math.ceil(Math.sqrt(i))||1,v=f*p*p,g=new x(v),y=e.normalized;e.normalized=!1;for(let w=0;w<i;w++){let b=f*w;g[b]=e.getX(w)/m,o>=2&&(g[b+1]=e.getY(w)/m),o>=3&&(g[b+2]=e.getZ(w)/m,f===4&&(g[b+3]=1)),o>=4&&(g[b+3]=e.getW(w)/m)}e.normalized=y,this.internalFormat=h,this.format=d,this.type=n,this.image.width=p,this.image.height=p,this.image.data=g,this.needsUpdate=!0,this.dispose(),e.itemSize=r,e.count=a}},hr=class extends da{constructor(){super(),this._forcedType=Me}};var dr=class extends da{constructor(){super(),this._forcedType=C}},ma=class{constructor(){this.index=new hr,this.position=new dr,this.bvhBounds=new H,this.bvhContents=new H,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if($i(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let r=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==r.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let a=sa(oa(t));this._cachedIndexAttr=new U(a,1,!1)}qi(t,r,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:r,bvhContents:a}=this;e&&e.dispose(),t&&t.dispose(),r&&r.dispose(),a&&a.dispose()}};function qi(e,t,r){let a=r.array,o=e.index?e.index.array:null;for(let i=0,s=t.length;i<s;i++){let l=3*i,c=3*t[i];for(let u=0;u<3;u++)a[l+u]=o?o[c+u]:c+u}}function $i(e,t,r){let a=e._roots;if(a.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let o=a[0],i=new Uint16Array(o),s=new Uint32Array(o),l=new Float32Array(o),c=o.byteLength/32,u=2*Math.ceil(Math.sqrt(c/2)),f=new Float32Array(4*u*u),n=Math.ceil(Math.sqrt(c)),d=new Uint32Array(2*n*n);for(let m=0;m<c;m++){let x=m*32/4,h=x*2,p=x;for(let v=0;v<3;v++)f[8*m+0+v]=l[p+0+v],f[8*m+4+v]=l[p+3+v];if(Y(h,i)){let v=te(h,i),g=Z(x,s),y=4294901760|v;d[m*2+0]=y,d[m*2+1]=g}else{let v=4*re(x,s)/32,g=cr(x,s);d[m*2+0]=g,d[m*2+1]=v}}t.image.data=f,t.image.width=u,t.image.height=u,t.format=D,t.type=C,t.internalFormat="RGBA32F",t.minFilter=E,t.magFilter=E,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),r.image.data=d,r.image.width=n,r.image.height=n,r.format=ht,r.type=Me,r.internalFormat="RG32UI",r.minFilter=E,r.magFilter=E,r.generateMipmaps=!1,r.needsUpdate=!0,r.dispose()}var yn=new I,bn=new I,wn=new I,Tn=new ie,Sn=new I,Mn=new I,An=new ie,In=new ie,_n=new z,Rn=new z;var it={};La(it,{bvh_distance_functions:()=>ji,bvh_ray_functions:()=>ga,bvh_struct_definitions:()=>Yi,common_functions:()=>pa});var pa=`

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
`,ji=`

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
`,ga=`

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
`,Yi=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var Pn=`
	${pa}
	${ga}
`;var Xi=new Wr(-1,1,1,-1,0,1),mr=class extends j{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},Qi=new mr,Q=class{constructor(t){this._mesh=new Be(Qi,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xi)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};function Oa(e,t,r=0){if(e.isInterleavedBufferAttribute){let a=e.itemSize;for(let o=0,i=e.count;o<i;o++){let s=o+r;t.setX(s,e.getX(o)),a>=2&&t.setY(s,e.getY(o)),a>=3&&t.setZ(s,e.getZ(o)),a>=4&&t.setW(s,e.getW(o))}}else{let a=t.array,o=a.constructor,i=a.BYTES_PER_ELEMENT*e.itemSize*r;new o(a.buffer,i,e.array.length).set(e.array)}}function ot(e,t=null){let r=e.array.constructor,a=e.normalized,o=e.itemSize,i=t===null?e.count:t;return new U(new r(o*i),o,a)}function je(e,t){if(!e&&!t)return!0;if(!!e!=!!t)return!1;let r=e.count===t.count,a=e.normalized===t.normalized,o=e.array.constructor===t.array.constructor,i=e.itemSize===t.itemSize;return!(!r||!a||!o||!i)}function Ki(e){let t=e[0].index!==null,r=new Set(Object.keys(e[0].attributes));if(!e[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let a=0;a<e.length;++a){let o=e[a],i=0;if(t!==(o.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let s in o.attributes){if(!r.has(s))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+s+'" attribute exists among all geometries, or in none of them.');i++}if(i!==r.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function Zi(e){let t=0;for(let r=0,a=e.length;r<a;r++)t+=e[r].getIndex().count;return t}function Ji(e){let t=0;for(let r=0,a=e.length;r<a;r++)t+=e[r].getAttribute("position").count;return t}function eo(e,t,r){e.index&&e.index.count!==t&&e.setIndex(null);let a=e.attributes;for(let o in a)a[o].count!==r&&e.deleteAttribute(o)}function to(e,t={},r=new j){let{useGroups:a=!1,forceUpdate:o=!1,skipAssigningAttributes:i=[],overwriteIndex:s=!0}=t;Ki(e);let l=e[0].index!==null,c=l?Zi(e):-1,u=Ji(e);if(eo(r,c,u),a){let n=0;for(let d=0,m=e.length;d<m;d++){let x=e[d],h;l?h=x.getIndex().count:h=x.getAttribute("position").count,r.addGroup(n,h,d),n+=h}}if(l){let n=!1;if(r.index||(r.setIndex(new U(new Uint32Array(c),1,!1)),n=!0),n||s){let d=0,m=0,x=r.getIndex();for(let h=0,p=e.length;h<p;h++){let v=e[h],g=v.getIndex();if(!(!o&&!n&&i[h]))for(let y=0;y<g.count;++y)x.setX(d+y,g.getX(y)+m);d+=g.count,m+=v.getAttribute("position").count}}}let f=Object.keys(e[0].attributes);for(let n=0,d=f.length;n<d;n++){let m=!1,x=f[n];if(!r.getAttribute(x)){let v=e[0].getAttribute(x);r.setAttribute(x,ot(v,u)),m=!0}let h=0,p=r.getAttribute(x);for(let v=0,g=e.length;v<g;v++){let y=e[v],w=!o&&!m&&i[v],b=y.getAttribute(x);w||Oa(b,p,h),h+=b.count}}}function ro(e,t,r){let a=e.index,o=e.attributes.position.count,i=a?a.count:o,s=e.groups;s.length===0&&(s=[{count:i,start:0,materialIndex:0}]);let l=e.getAttribute("materialIndex");if(!l||l.count!==o){let u;r.length<=255?u=new Uint8Array(o):u=new Uint16Array(o),l=new U(u,1,!1),e.deleteAttribute("materialIndex"),e.setAttribute("materialIndex",l)}let c=l.array;for(let u=0;u<s.length;u++){let f=s[u],n=f.start,d=f.count,m=Math.min(d,i-n),x=Array.isArray(t)?t[f.materialIndex]:t,h=r.indexOf(x);for(let p=0;p<m;p++){let v=n+p;a&&(v=a.getX(v)),c[v]=h}}}function ao(e,t){if(!e.index){let r=e.attributes.position.count,a=new Array(r);for(let o=0;o<r;o++)a[o]=o;e.setIndex(a)}if(!e.attributes.normal&&t&&t.includes("normal")&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes("uv")){let r=e.attributes.position.count;e.setAttribute("uv",new U(new Float32Array(r*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes("uv2")){let r=e.attributes.position.count;e.setAttribute("uv2",new U(new Float32Array(r*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes("tangent"))if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let r=e.attributes.position.count;e.setAttribute("tangent",new U(new Float32Array(r*4),4,!1))}if(!e.attributes.color&&t&&t.includes("color")){let r=e.attributes.position.count,a=new Float32Array(r*4);a.fill(1),e.setAttribute("color",new U(a,4))}}function wr(e){let t=0;if(e.byteLength!==0){let r=new Uint8Array(e);for(let a=0;a<e.byteLength;a++){let o=r[a];t=(t<<5)-t+o,t|=0}}return t}function va(e){let t=e.uuid,r=Object.values(e.attributes);e.index&&(r.push(e.index),t+=`index|${e.index.version}`);let a=Object.keys(r).sort();for(let o of a){let i=r[o];t+=`${o}_${i.version}|`}return t}function xa(e){let t=e.skeleton;return t?(t.boneTexture||t.computeBoneTexture(),`${wr(t.boneTexture.image.data.buffer)}_${t.boneTexture.uuid}`):null}var io=class{constructor(e=null){this.matrixWorld=new z,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=va(t),this.primitiveCount=r,this.skeletonHash=xa(e)}didChange(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===va(t)&&this.skeletonHash===xa(e)&&this.primitiveCount===r)}},Ie=new I,_e=new I,Re=new I,ya=new ie,Ct=new I,pr=new I,ba=new ie,wa=new ie,Et=new z,Ta=new z;function Sa(e,t,r){let a=e.skeleton,o=e.geometry,i=a.bones,s=a.boneInverses;ba.fromBufferAttribute(o.attributes.skinIndex,t),wa.fromBufferAttribute(o.attributes.skinWeight,t),Et.elements.fill(0);for(let l=0;l<4;l++){let c=wa.getComponent(l);if(c!==0){let u=ba.getComponent(l);Ta.multiplyMatrices(i[u].matrixWorld,s[u]),oo(Et,Ta,c)}}return Et.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),r.transformDirection(Et),r}function gr(e,t,r,a,o){Ct.set(0,0,0);for(let i=0,s=e.length;i<s;i++){let l=t[i],c=e[i];l!==0&&(pr.fromBufferAttribute(c,a),r?Ct.addScaledVector(pr,l):Ct.addScaledVector(pr.sub(o),l))}o.add(Ct)}function oo(e,t,r){let a=e.elements,o=t.elements;for(let i=0,s=o.length;i<s;i++)a[i]+=o[i]*r}function so(e){let{index:t,attributes:r}=e;if(t)for(let a=0,o=t.count;a<o;a+=3){let i=t.getX(a),s=t.getX(a+2);t.setX(a,s),t.setX(a+2,i)}else for(let a in r){let o=r[a],i=o.itemSize;for(let s=0,l=o.count;s<l;s+=3)for(let c=0;c<i;c++){let u=o.getComponent(s,c),f=o.getComponent(s+2,c);o.setComponent(s,c,f),o.setComponent(s+2,c,u)}}return e}function no(e,t={},r=new j){t={applyWorldTransforms:!0,attributes:[],...t};let a=e.geometry,o=t.applyWorldTransforms,i=t.attributes.includes("normal"),s=t.attributes.includes("tangent"),l=a.attributes,c=r.attributes;for(let g in r.attributes)(!t.attributes.includes(g)||!(g in a.attributes))&&r.deleteAttribute(g);!r.index&&a.index&&(r.index=a.index.clone()),c.position||r.setAttribute("position",ot(l.position)),i&&!c.normal&&l.normal&&r.setAttribute("normal",ot(l.normal)),s&&!c.tangent&&l.tangent&&r.setAttribute("tangent",ot(l.tangent)),je(a.index,r.index),je(l.position,c.position),i&&je(l.normal,c.normal),s&&je(l.tangent,c.tangent);let u=l.position,f=i?l.normal:null,n=s?l.tangent:null,d=a.morphAttributes.position,m=a.morphAttributes.normal,x=a.morphAttributes.tangent,h=a.morphTargetsRelative,p=e.morphTargetInfluences,v=new Ut;v.getNormalMatrix(e.matrixWorld),a.index&&r.index.array.set(a.index.array);for(let g=0,y=l.position.count;g<y;g++)Ie.fromBufferAttribute(u,g),f&&_e.fromBufferAttribute(f,g),n&&(ya.fromBufferAttribute(n,g),Re.fromBufferAttribute(n,g)),p&&(d&&gr(d,p,h,g,Ie),m&&gr(m,p,h,g,_e),x&&gr(x,p,h,g,Re)),e.isSkinnedMesh&&(e.applyBoneTransform(g,Ie),f&&Sa(e,g,_e),n&&Sa(e,g,Re)),o&&Ie.applyMatrix4(e.matrixWorld),c.position.setXYZ(g,Ie.x,Ie.y,Ie.z),f&&(o&&_e.applyNormalMatrix(v),c.normal.setXYZ(g,_e.x,_e.y,_e.z)),n&&(o&&Re.transformDirection(e.matrixWorld),c.tangent.setXYZW(g,Re.x,Re.y,Re.z,ya.w));for(let g in t.attributes){let y=t.attributes[g];y==="position"||y==="tangent"||y==="normal"||!(y in l)||(c[y]||r.setAttribute(y,ot(l[y])),je(l[y],c[y]),Oa(l[y],c[y]))}return e.matrixWorld.determinant()<0&&so(r),r}var lo=class extends j{constructor(){super(),this.version=0,this.hash=null,this._diff=new io}isCompatible(e,t){let r=e.geometry;for(let a=0;a<t.length;a++){let o=t[a],i=r.attributes[o],s=this.attributes[o];if(i&&!je(i,s))return!1}return!0}updateFrom(e,t){let r=this._diff;return r.didChange(e)?(no(e,t,this),r.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}},yr=0,Ha=1,Wa=2;function co(e,t){for(let r=0,a=e.length;r<a;r++)e[r].traverseVisible(o=>{o.isMesh&&t(o)})}function uo(e){let t=[];for(let r=0,a=e.length;r<a;r++){let o=e[r];Array.isArray(o.material)?t.push(...o.material):t.push(o.material)}return t}function fo(e,t,r){if(e.length===0){t.setIndex(null);let a=t.attributes;for(let o in a)t.deleteAttribute(o);for(let o in r.attributes)t.setAttribute(r.attributes[o],new U(new Float32Array(0),4,!1))}else to(e,r,t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0}var ho=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new Vt,t=new j;t.setAttribute("position",new U(new Float32Array(9),3)),this._dummyMesh=new Be(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return co(this.objects,t=>{e.push(t)}),e.sort((t,r)=>t.uuid>r.uuid?1:t.uuid<r.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),r=new Set(e.keys()),a={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let o=0,i=t.length;o<i;o++){let s=t[o],l=s.uuid;r.delete(l);let c=e.get(l);(!c||!c.isCompatible(s,this.attributes))&&(c&&c.dispose(),c=new lo,e.set(l,c)),c.updateFrom(s,a)&&this.generateMissingAttributes&&ao(c,this.attributes)}r.forEach(o=>{e.delete(o)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new j){let{useGroups:t,overwriteIndex:r,_intermediateGeometry:a,_geometryMergeSets:o}=this,i=this._getMeshes(),s=[],l=[],c=o.get(e)||[];this._updateIntermediateGeometries();let u=!1;i.length!==c.length&&(u=!0);for(let n=0,d=i.length;n<d;n++){let m=i[n],x=a.get(m.uuid);l.push(x);let h=c[n];!h||h.uuid!==x.uuid?(s.push(!1),u=!0):h.version!==x.version?s.push(!1):s.push(!0)}fo(l,e,{useGroups:t,forceUpdate:u,skipAssigningAttributes:s,overwriteIndex:r}),u&&e.dispose(),o.set(e,l.map(n=>({version:n.version,uuid:n.uuid})));let f=yr;return u?f=Wa:s.includes(!1)&&(f=Ha),{changeType:f,materials:uo(i),geometry:e}}};function mo(e){let t=new Set;for(let r=0,a=e.length;r<a;r++){let o=e[r];for(let i in o){let s=o[i];s&&s.isTexture&&t.add(s)}}return Array.from(t)}function po(e){let t=[],r=new Set;for(let o=0,i=e.length;o<i;o++)e[o].traverse(s=>{s.visible&&(s.isRectAreaLight||s.isSpotLight||s.isPointLight||s.isDirectionalLight)&&(t.push(s),s.iesMap&&r.add(s.iesMap))});let a=Array.from(r).sort((o,i)=>o.uuid<i.uuid?1:o.uuid>i.uuid?-1:0);return{lights:t,iesTextures:a}}var Tr=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new j,this.staticGeometryGenerator=new ho(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:r,attributes:a}=this,o=t.objects;t.attributes=a,o.forEach(f=>{f.traverse(n=>{n.isSkinnedMesh&&n.skeleton&&n.skeleton.update()})});let i=t.generate(r),s=i.materials,l=mo(s),{lights:c,iesTextures:u}=po(o);if(i.changeType!==yr&&ro(r,s,s),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===Wa){let f={strategy:ia,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(r,f):this.bvh=new fa(r,f)}else i.changeType===Ha&&this.bvh.refit()}return{bvhChanged:i.changeType!==yr,bvh:this.bvh,lights:c,iesTextures:u,geometry:r,materials:s,textures:l,objects:o}}},Jn=class extends Tr{constructor(...e){super(...e),console.warn('DynamicPathTracingSceneGenerator has been deprecated and renamed to "PathTracingSceneGenerator".')}},el=class extends Tr{constructor(...e){super(...e),console.warn('PathTracingSceneWorker has been deprecated and renamed to "PathTracingSceneGenerator".')}},st=class extends ye{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(r){this.uniforms[t].value=r}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}},go=class extends st{constructor(e){super({blending:le,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}};function zt(e=1){let t="uint";return e>1&&(t="uvec"+e),`
		${t} sobolReverseBits( ${t} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${t} sobolHashCombine( uint seed, ${t} v ) {

			return seed ^ ( v + ${t}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${t} sobolLaineKarrasPermutation( ${t} x, ${t} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${t} nestedUniformScrambleBase2( ${t} x, ${t} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function kt(e=1){let t="uint",r="float",a="",o=".r",i="1u";return e>1&&(t="uvec"+e,r="vec"+e,a=e+"",e===2?(o=".rg",i="uvec2( 1u, 2u )"):e===3?(o=".rgb",i="uvec3( 1u, 2u, 3u )"):(o="",i="uvec4( 1u, 2u, 3u, 4u )")),`

		${r} sobol${a}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${r} sobol_pt = sobolGetTexturePoint( shuffled_index )${o};
			${t} result = ${t}( sobol_pt * 16777216.0 );

			${t} seed2 = sobolHashCombine( seed, ${i} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${r}( result >> 8 );

		}
	`}var Ua=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${zt(1)}
	${zt(2)}
	${zt(3)}
	${zt(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,vo=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,xo=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${kt(1)}
	${kt(2)}
	${kt(3)}
	${kt(4)}

`,yo=class extends st{constructor(){super({blending:le,uniforms:{resolution:{value:new N}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${Ua}
				${vo}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},bo=class{generate(e,t=256){let r=new me(t,t,{type:C,format:D,minFilter:E,magFilter:E,generateMipmaps:!1}),a=e.getRenderTarget();e.setRenderTarget(r);let o=new Q(new yo);return o.material.resolution.set(t,t),o.render(e),e.setRenderTarget(a),o.dispose(),r}},wo=class extends mt{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}},To=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof wo?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function vr(e){let t=new Uint16Array(e.length);for(let r=0,a=e.length;r<a;++r)t[r]=K.toHalfFloat(e[r]);return t}function Ma(e,t,r=0,a=e.length){let o=r,i=r+a-1;for(;o<i;){let s=o+i>>1;e[s]<t?o=s+1:i=s}return o-r}function So(e,t,r){return .2126*e+.7152*t+.0722*r}function Mo(e,t=$){let r=e.clone();r.source=new Cr({...r.image});let{width:a,height:o,data:i}=r.image,s=i;if(r.type!==t){t===$?s=new Uint16Array(i.length):s=new Float32Array(i.length);let l;i instanceof Int8Array||i instanceof Int16Array||i instanceof Int32Array?l=2**(8*i.BYTES_PER_ELEMENT-1)-1:l=2**(8*i.BYTES_PER_ELEMENT)-1;for(let c=0,u=i.length;c<u;c++){let f=i[c];r.type===$&&(f=K.fromHalfFloat(i[c])),r.type!==C&&r.type!==$&&(f/=l),t===$&&(s[c]=K.toHalfFloat(f))}r.image.data=s,r.type=t}if(r.flipY){let l=s;s=s.slice();for(let c=0;c<o;c++)for(let u=0;u<a;u++){let f=o-c-1,n=4*(c*a+u),d=4*(f*a+u);s[d+0]=l[n+0],s[d+1]=l[n+1],s[d+2]=l[n+2],s[d+3]=l[n+3]}r.flipY=!1,r.image.data=s}return r}var Ao=class{constructor(){let e=new H(vr(new Float32Array([0,0,0,0])),1,1);e.type=$,e.format=D,e.minFilter=q,e.magFilter=q,e.wrapS=ae,e.wrapT=ae,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new H(vr(new Float32Array([0,1])),1,2);t.type=$,t.format=Ae,t.minFilter=q,t.magFilter=q,t.generateMipmaps=!1,t.needsUpdate=!0;let r=new H(vr(new Float32Array([0,0,1,1])),2,2);r.type=$,r.format=Ae,r.minFilter=q,r.magFilter=q,r.generateMipmaps=!1,r.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=r,this.totalSum=0}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=Mo(e);t.wrapS=ae,t.wrapT=ee;let{width:r,height:a,data:o}=t.image,i=new Float32Array(r*a),s=new Float32Array(r*a),l=new Float32Array(a),c=new Float32Array(a),u=0,f=0;for(let h=0;h<a;h++){let p=0;for(let v=0;v<r;v++){let g=h*r+v,y=K.fromHalfFloat(o[4*g+0]),w=K.fromHalfFloat(o[4*g+1]),b=K.fromHalfFloat(o[4*g+2]),M=So(y,w,b);p+=M,u+=M,i[g]=M,s[g]=p}if(p!==0)for(let v=h*r,g=h*r+r;v<g;v++)i[v]/=p,s[v]/=p;f+=p,l[h]=p,c[h]=f}if(f!==0)for(let h=0,p=l.length;h<p;h++)l[h]/=f,c[h]/=f;let n=new Uint16Array(a),d=new Uint16Array(r*a);for(let h=0;h<a;h++){let p=(h+1)/a,v=Ma(c,p);n[h]=K.toHalfFloat((v+.5)/a)}for(let h=0;h<a;h++)for(let p=0;p<r;p++){let v=h*r+p,g=(p+1)/r,y=Ma(s,g,h*r,r);d[v]=K.toHalfFloat((y+.5)/r)}this.dispose();let{marginalWeights:m,conditionalWeights:x}=this;m.image={width:a,height:1,data:n},m.needsUpdate=!0,x.image={width:r,height:a,data:d},x.needsUpdate=!0,this.totalSum=u,this.map=t}},xr=6,Io=0,_o=1,Ro=2,Po=3,Fo=4,he=new I,J=new I,Aa=new z,Le=new kr,Ia=new I,qe=new I,Bo=new I(0,1,0),Do=class{constructor(){let e=new H(new Float32Array(4),1,1);e.format=D,e.type=C,e.wrapS=ee,e.wrapT=ee,e.generateMipmaps=!1,e.minFilter=E,e.magFilter=E,this.tex=e,this.count=0}updateFrom(e,t=[]){let r=this.tex,a=Math.max(e.length*xr,1),o=Math.ceil(Math.sqrt(a));r.image.width!==o&&(r.dispose(),r.image.data=new Float32Array(o*o*4),r.image.width=o,r.image.height=o);let i=r.image.data;for(let l=0,c=e.length;l<c;l++){let u=e[l],f=l*xr*4,n=0;for(let m=0;m<xr*4;m++)i[f+m]=0;u.getWorldPosition(J),i[f+n++]=J.x,i[f+n++]=J.y,i[f+n++]=J.z;let d=Io;if(u.isRectAreaLight&&u.isCircular?d=_o:u.isSpotLight?d=Ro:u.isDirectionalLight?d=Po:u.isPointLight&&(d=Fo),i[f+n++]=d,i[f+n++]=u.color.r,i[f+n++]=u.color.g,i[f+n++]=u.color.b,i[f+n++]=u.intensity,u.getWorldQuaternion(Le),u.isRectAreaLight)he.set(u.width,0,0).applyQuaternion(Le),i[f+n++]=he.x,i[f+n++]=he.y,i[f+n++]=he.z,n++,J.set(0,u.height,0).applyQuaternion(Le),i[f+n++]=J.x,i[f+n++]=J.y,i[f+n++]=J.z,i[f+n++]=he.cross(J).length()*(u.isCircular?Math.PI/4:1);else if(u.isSpotLight){let m=u.radius||0;Ia.setFromMatrixPosition(u.matrixWorld),qe.setFromMatrixPosition(u.target.matrixWorld),Aa.lookAt(Ia,qe,Bo),Le.setFromRotationMatrix(Aa),he.set(1,0,0).applyQuaternion(Le),i[f+n++]=he.x,i[f+n++]=he.y,i[f+n++]=he.z,n++,J.set(0,1,0).applyQuaternion(Le),i[f+n++]=J.x,i[f+n++]=J.y,i[f+n++]=J.z,i[f+n++]=Math.PI*m*m,i[f+n++]=m,i[f+n++]=u.decay,i[f+n++]=u.distance,i[f+n++]=Math.cos(u.angle),i[f+n++]=Math.cos(u.angle*(1-u.penumbra)),i[f+n++]=u.iesMap?t.indexOf(u.iesMap):-1}else if(u.isPointLight){let m=he.setFromMatrixPosition(u.matrixWorld);i[f+n++]=m.x,i[f+n++]=m.y,i[f+n++]=m.z,n++,n+=4,n+=1,i[f+n++]=u.decay,i[f+n++]=u.distance}else if(u.isDirectionalLight){let m=he.setFromMatrixPosition(u.matrixWorld),x=J.setFromMatrixPosition(u.target.matrixWorld);qe.subVectors(m,x).normalize(),i[f+n++]=qe.x,i[f+n++]=qe.y,i[f+n++]=qe.z}}this.count=e.length;let s=wr(i.buffer);return this.hash!==s?(this.hash=s,r.needsUpdate=!0,!0):!1}};function _a(e,t,r,a,o){if(t>a)throw new Error;let i=e.length/t,s=e.constructor.BYTES_PER_ELEMENT*8,l=1;switch(e.constructor){case Uint8Array:case Uint16Array:case Uint32Array:l=2**s-1;break;case Int8Array:case Int16Array:case Int32Array:l=2**(s-1)-1;break}for(let c=0;c<i;c++){let u=4*c,f=t*c;for(let n=0;n<a;n++)r[o+u+n]=t>=n+1?e[f+n]/l:0}}var Co=class extends Er{constructor(){super(),this._textures=[],this.type=C,this.format=D,this.internalFormat="RGBA32F"}updateAttribute(e,t){let r=this._textures[e];r.updateFrom(t);let a=r.image,o=this.image;if(a.width!==o.width||a.height!==o.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:i,height:s,data:l}=o,c=i*s*4*e,u=t.itemSize;u===3&&(u=4),_a(r.image.data,u,l,4,c),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,r=e.length;for(let u=0,f=r;u<f;u++)if(e[u].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let a=this._textures;for(;a.length<r;){let u=new dr;a.push(u)}for(;a.length>r;)a.pop();for(let u=0,f=r;u<f;u++)a[u].updateFrom(e[u]);let o=a[0].image,i=this.image;(o.width!==i.width||o.height!==i.height||o.depth!==r)&&(i.width=o.width,i.height=o.height,i.depth=r,i.data=new Float32Array(i.width*i.height*i.depth*4));let{data:s,width:l,height:c}=i;for(let u=0,f=r;u<f;u++){let n=a[u],d=l*c*4*u,m=e[u].itemSize;m===3&&(m=4),_a(n.image.data,m,s,4,d)}this.dispose(),this.needsUpdate=!0}},Eo=class extends Co{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,r,a){this.setAttributes([e,t,r,a])}};function Sr(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function br(e){return`${e.source.uuid}:${e.colorSpace}`}function zo(e){let t=new Set,r=[];for(let a=0,o=e.length;a<o;a++){let i=e[a],s=br(i);t.has(s)||(t.add(s),r.push(i))}return r}function ko(e){let t=e.map(a=>a.iesMap||null).filter(a=>a),r=new Set(t);return Array.from(r).sort(Sr)}function No(e){let t=new Set;for(let a=0,o=e.length;a<o;a++){let i=e[a];for(let s in i){let l=i[s];l&&l.isTexture&&t.add(l)}}let r=Array.from(t);return zo(r).sort(Sr)}function Oo(e){let t=[];return e.traverse(r=>{r.visible&&(r.isRectAreaLight||r.isSpotLight||r.isPointLight||r.isDirectionalLight)&&t.push(r)}),t.sort(Sr)}var Va=45,Ra=Va*4,Ho=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},Wo=class extends H{constructor(){super(new Float32Array(4),1,1),this.format=D,this.type=C,this.wrapS=ee,this.wrapT=ee,this.minFilter=E,this.magFilter=E,this.generateMipmaps=!1,this.features=new Ho}updateFrom(e,t){function r(m,x,h=-1){if(x in m&&m[x]){let p=br(m[x]);return f[p]}else return h}function a(m,x,h){return x in m?m[x]:h}function o(m,x,h,p){let v=m[x]&&m[x].isTexture?m[x]:null;if(v){v.matrixAutoUpdate&&v.updateMatrix();let g=v.matrix.elements,y=0;h[p+y++]=g[0],h[p+y++]=g[3],h[p+y++]=g[6],y++,h[p+y++]=g[1],h[p+y++]=g[4],h[p+y++]=g[7],y++}return 8}let i=0,s=e.length*Va,l=Math.ceil(Math.sqrt(s))||1,{image:c,features:u}=this,f={};for(let m=0,x=t.length;m<x;m++)f[br(t[m])]=m;c.width!==l&&(this.dispose(),c.data=new Float32Array(l*l*4),c.width=l,c.height=l);let n=c.data;u.reset();for(let m=0,x=e.length;m<x;m++){let h=e[m];if(h.isFogVolumeMaterial){u.setUsed("FOG");for(let g=0;g<Ra;g++)n[i+g]=0;n[i+0+0]=h.color.r,n[i+0+1]=h.color.g,n[i+0+2]=h.color.b,n[i+8+3]=a(h,"emissiveIntensity",0),n[i+12+0]=h.emissive.r,n[i+12+1]=h.emissive.g,n[i+12+2]=h.emissive.b,n[i+52+1]=h.density,n[i+52+3]=0,n[i+56+2]=4,i+=Ra;continue}n[i++]=h.color.r,n[i++]=h.color.g,n[i++]=h.color.b,n[i++]=r(h,"map"),n[i++]=a(h,"metalness",0),n[i++]=r(h,"metalnessMap"),n[i++]=a(h,"roughness",0),n[i++]=r(h,"roughnessMap"),n[i++]=a(h,"ior",1.5),n[i++]=a(h,"transmission",0),n[i++]=r(h,"transmissionMap"),n[i++]=a(h,"emissiveIntensity",0),"emissive"in h?(n[i++]=h.emissive.r,n[i++]=h.emissive.g,n[i++]=h.emissive.b):(n[i++]=0,n[i++]=0,n[i++]=0),n[i++]=r(h,"emissiveMap"),n[i++]=r(h,"normalMap"),"normalScale"in h?(n[i++]=h.normalScale.x,n[i++]=h.normalScale.y):(n[i++]=1,n[i++]=1),n[i++]=a(h,"clearcoat",0),n[i++]=r(h,"clearcoatMap"),n[i++]=a(h,"clearcoatRoughness",0),n[i++]=r(h,"clearcoatRoughnessMap"),n[i++]=r(h,"clearcoatNormalMap"),"clearcoatNormalScale"in h?(n[i++]=h.clearcoatNormalScale.x,n[i++]=h.clearcoatNormalScale.y):(n[i++]=1,n[i++]=1),i++,n[i++]=a(h,"sheen",0),"sheenColor"in h?(n[i++]=h.sheenColor.r,n[i++]=h.sheenColor.g,n[i++]=h.sheenColor.b):(n[i++]=0,n[i++]=0,n[i++]=0),n[i++]=r(h,"sheenColorMap"),n[i++]=a(h,"sheenRoughness",0),n[i++]=r(h,"sheenRoughnessMap"),n[i++]=r(h,"iridescenceMap"),n[i++]=r(h,"iridescenceThicknessMap"),n[i++]=a(h,"iridescence",0),n[i++]=a(h,"iridescenceIOR",1.3);let p=a(h,"iridescenceThicknessRange",[100,400]);n[i++]=p[0],n[i++]=p[1],"specularColor"in h?(n[i++]=h.specularColor.r,n[i++]=h.specularColor.g,n[i++]=h.specularColor.b):(n[i++]=1,n[i++]=1,n[i++]=1),n[i++]=r(h,"specularColorMap"),n[i++]=a(h,"specularIntensity",1),n[i++]=r(h,"specularIntensityMap");let v=a(h,"thickness",0)===0&&a(h,"attenuationDistance",1/0)===1/0;if(n[i++]=Number(v),i++,"attenuationColor"in h?(n[i++]=h.attenuationColor.r,n[i++]=h.attenuationColor.g,n[i++]=h.attenuationColor.b):(n[i++]=1,n[i++]=1,n[i++]=1),n[i++]=a(h,"attenuationDistance",1/0),n[i++]=r(h,"alphaMap"),n[i++]=h.opacity,n[i++]=h.alphaTest,!v&&h.transmission>0)n[i++]=0;else switch(h.side){case Ye:n[i++]=1;break;case nt:n[i++]=-1;break;case lt:n[i++]=0;break}n[i++]=Number(a(h,"matte",!1)),n[i++]=Number(a(h,"castShadow",!0)),n[i++]=Number(h.vertexColors)|Number(h.flatShading)<<1,n[i++]=Number(h.transparent),i+=o(h,"map",n,i),i+=o(h,"metalnessMap",n,i),i+=o(h,"roughnessMap",n,i),i+=o(h,"transmissionMap",n,i),i+=o(h,"emissiveMap",n,i),i+=o(h,"normalMap",n,i),i+=o(h,"clearcoatMap",n,i),i+=o(h,"clearcoatNormalMap",n,i),i+=o(h,"clearcoatRoughnessMap",n,i),i+=o(h,"sheenColorMap",n,i),i+=o(h,"sheenRoughnessMap",n,i),i+=o(h,"iridescenceMap",n,i),i+=o(h,"iridescenceThicknessMap",n,i),i+=o(h,"specularColorMap",n,i),i+=o(h,"specularIntensityMap",n,i)}let d=wr(n.buffer);return this.hash!==d?(this.hash=d,this.needsUpdate=!0,!0):!1}},Pa=new ce;function Uo(e){return e?`${e.uuid}:${e.version}`:null}function Vo(e,t){for(let r in t)r in e&&(e[r]=t[r])}var Fa=class extends zr{constructor(e,t,r){let a={format:D,type:Xe,minFilter:q,magFilter:q,wrapS:ae,wrapT:ae,generateMipmaps:!1,...r};super(e,t,1,a),Vo(this.texture,a),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];let o=new Q(new Go);this.fsQuad=o}setTextures(e,t,r=this.width,a=this.height){let o=e.getRenderTarget(),i=e.toneMapping,s=e.getClearAlpha();e.getClearColor(Pa);let l=t.length||1;(r!==this.width||a!==this.height||this.depth!==l)&&(this.setSize(r,a,l),this.hashes=new Array(l).fill(null)),e.setClearColor(0,0),e.toneMapping=Rr;let c=this.fsQuad,u=this.hashes,f=!1;for(let n=0,d=l;n<d;n++){let m=t[n],x=Uo(m);m&&(u[n]!==x||m.isWebGLRenderTarget)&&(m.matrixAutoUpdate=!1,m.matrix.identity(),c.material.map=m,e.setRenderTarget(this,n),c.render(e),m.updateMatrix(),m.matrixAutoUpdate=!0,u[n]=x,f=!0)}return c.material.map=null,e.setClearColor(Pa,s),e.setRenderTarget(o),e.toneMapping=i,f}dispose(){super.dispose(),this.fsQuad.dispose()}},Go=class extends ye{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}};function Lo(e,t=Math.random()){for(let r=e.length-1;r>0;r--){let a=Math.floor(t()*(r+1)),o=e[r];e[r]=e[a],e[a]=o}return e}var qo=class{constructor(e,t,r=Math.random){let a=e**t,o=new Uint16Array(a),i=a;for(let s=0;s<a;s++)o[s]=s;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let s=0;s<a;s++)o[s]=s;i=0},this.reshuffle=function(){i=0},this.next=function(){let{samples:s}=this;i>=o.length&&(Lo(o,r),this.reshuffle());let l=o[i++];for(let c=0;c<t;c++)s[c]=(l%e+r())/e,l=Math.floor(l/e);return s}}},$o=class{constructor(e,t,r=Math.random){let a=0;for(let l of t)a+=l;let o=new Float32Array(a),i=[],s=0;for(let l of t){let c=new qo(e,l,r);c.samples=new Float32Array(o.buffer,s,c.samples.length),s+=c.samples.length*4,i.push(c)}this.samples=o,this.strataCount=e,this.next=function(){for(let l of i)l.next();return o},this.reshuffle=function(){for(let l of i)l.reshuffle()},this.reset=function(){for(let l of i)l.reset()}}},jo=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},Yo=class extends H{constructor(e=1,t=1,r=8){super(new Float32Array(1),1,1,D,C),this.minFilter=E,this.magFilter=E,this.strata=r,this.sampler=null,this.generator=new jo,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,r)}init(e=this.image.height,t=this.image.width,r=this.strata){let{image:a}=this;if(a.width===t&&a.height===e&&this.sampler!==null)return;let o=new Array(e*t).fill(4),i=new $o(r,o,this.random);a.width=t,a.height=e,a.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Xo(e,t=Math.random){for(let r=e.length-1;r>0;r--){let a=~~((t()-1e-6)*r),o=e[r];e[r]=e[a],e[a]=o}}function Qo(e,t){e.fill(0);for(let r=0;r<t;r++)e[r]=1}var Ba=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,r=1/0,a=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==0)continue;let s=e[o];s<r&&(r=s,a=o)}return a}findCluster(){let{score:e,binaryPattern:t}=this,r=-1/0,a=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==1)continue;let s=e[o];s>r&&(r=s,a=o)}return a}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),r=2*t+1,a=new Float32Array(r*r),o=e*e;for(let i=-t;i<=t;i++)for(let s=-t;s<=t;s++){let l=(t+s)*r+i+t,c=i*i+s*s;a[l]=Math.E**(-c/(2*o))}this.lookupTable=a,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:r}=this;t.fill(0);for(let a=0,o=e.length;a<o;a++)if(e[a]===0){let i=~~(a/r),s=a-i*r;this.updateScore(s,i,1),e[a]=1}else e[a]=0}updateScore(e,t,r){let{size:a,score:o,lookupTable:i}=this,s=this.radius,l=2*s+1;for(let c=-s;c<=s;c++)for(let u=-s;u<=s;u++){let f=(s+u)*l+c+s,n=i[f],d=e+c;d=d<0?a+d:d%a;let m=t+u;m=m<0?a+m:m%a;let x=m*a+d;o[x]+=r*n}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,r=~~(e/t),a=e-r*t;this.updateScore(a,r,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,r=~~(e/t),a=e-r*t;this.updateScore(a,r,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}},Ko=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new Ba(1),this.savedSamples=new Ba(1)}generate(){let{samples:e,savedSamples:t,sigma:r,majorityPointsRatio:a,size:o}=this;e.resize(o),e.setSigma(r);let i=Math.floor(o*o*a),s=e.binaryPattern;Qo(s,i),Xo(s,this.random);for(let f=0,n=s.length;f<n;f++)s[f]===1&&e.addPointIndex(f);for(;;){let f=e.findCluster();e.removePointIndex(f);let n=e.findVoid();if(f===n){e.addPointIndex(f);break}e.addPointIndex(n)}let l=new Uint32Array(o*o);t.copy(e);let c;for(c=e.count-1;c>=0;){let f=e.findCluster();e.removePointIndex(f),l[f]=c,c--}let u=o*o;for(c=t.count;c<u/2;){let f=t.findVoid();t.addPointIndex(f),l[f]=c,c++}for(t.invert();c<u;){let f=t.findCluster();t.removePointIndex(f),l[f]=c,c++}return{data:l,maxValue:u}}};function Zo(e){return e>=3?4:e}function Jo(e){switch(e){case 1:return Ae;case 2:return ft;default:return D}}var es=class extends H{constructor(e=64,t=1){super(new Float32Array(4),1,1,D,C),this.minFilter=E,this.magFilter=E,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,r=new Ko;r.channels=e,r.size=t;let a=Zo(e),o=Jo(a);(this.image.width!==t||o!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*a),this.format=o,this.dispose());let i=this.image.data;for(let s=0,l=e;s<l;s++){let c=r.generate(),u=c.data,f=c.maxValue;for(let n=0,d=u.length;n<d;n++){let m=u[n]/f;i[n*a+s]=m}}this.needsUpdate=!0}},ts=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,rs=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,as=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`,is=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * 45u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );

		return m;

	}

`,os=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`,ss=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`,ns=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`,ls=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`,cs=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`,us=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`,fs=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`,hs=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`,Mr=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`,Da=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`,ds=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`,ms=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );
		color *= wi.z;

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`,ps=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`,gs=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`,vs=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`,xs=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`,ys=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * 45u;
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`,bs=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`,ws=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = blades == 0 ? sampleCircle( shapeUVW.xy ) : sampleRegularPolygon( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`,Ts=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`,Ss=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`,Ms=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`,As=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`,Is=class extends st{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3},uniforms:{resolution:{value:new N},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new To},cameraWorldMatrix:{value:new z},invProjectionMatrix:{value:new z},bvh:{value:new ma},attributesArray:{value:new Eo},materialIndexAttribute:{value:new hr},materials:{value:new Wo},textures:{value:new Fa().texture},lights:{value:new Do},iesProfiles:{value:new Fa(360,180,{type:$,wrapS:ee,wrapT:ee}).texture},environmentIntensity:{value:1},environmentRotation:{value:new z},envMapInfo:{value:new Ao},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new z},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new Yo},stratifiedOffsetTexture:{value:new es(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${it.common_functions}
				${it.bvh_struct_definitions}
				${it.bvh_ray_functions}

				// uniform structs
				${ts}
				${as}
				${rs}
				${is}
				${os}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${ds}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Da}
					${Ua}
					${xo}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Da}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${hs}
				${cs}
				${Mr}
				${us}
				${fs}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${ls}
				${ss}
				${ns}

				${ys}
				${gs}
				${xs}
				${vs}
				${ps}
				${ms}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${Ms}
				${ws}
				${As}
				${bs}
				${Ts}
				${Ss}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}};function*_s(){let{_renderer:e,_fsQuad:t,_blendQuad:r,_primaryTarget:a,_blendTargets:o,_sobolTarget:i,_subframe:s,alpha:l,material:c}=this,u=new ie,f=new ie,n=r.material,[d,m]=o;for(;;){l?(n.opacity=this._opacityFactor/(this.samples+1),c.blending=le,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=ct);let[x,h,p,v]=s,g=a.width,y=a.height;c.resolution.set(g*p,y*v),c.sobolTexture=i.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let w=this.tiles.x||1,b=this.tiles.y||1,M=w*b,T=Math.ceil(g*p),S=Math.ceil(y*v),A=Math.floor(x*g),R=Math.floor(h*y),P=Math.ceil(T/w),_=Math.ceil(S/b);for(let F=0;F<b;F++)for(let B=0;B<w;B++){let O=e.getRenderTarget(),L=e.autoClear,de=e.getScissorTest();e.getScissor(u),e.getViewport(f);let ge=B,Ar=F;if(!this.stableTiles){let Ht=this._currentTile%(w*b);ge=Ht%w,Ar=~~(Ht/w),this._currentTile=Ht+1}let Ir=b-Ar-1;a.scissor.set(A+ge*P,R+Ir*_,Math.min(P,T-ge*P),Math.min(_,S-Ir*_)),a.viewport.set(A,R,T,S),e.setRenderTarget(a),e.setScissorTest(!0),e.autoClear=!1,t.render(e),e.setViewport(f),e.setScissor(u),e.setScissorTest(de),e.setRenderTarget(O),e.autoClear=L,l&&(n.target1=d.texture,n.target2=a.texture,e.setRenderTarget(m),r.render(e),e.setRenderTarget(O)),this.samples+=1/M,B===w-1&&F===b-1&&(this.samples=Math.round(this.samples)),yield}[d,m]=[m,d]}}var Ca=new ce,Ea=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new N(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new ie(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Q(new Is),this._blendQuad=new Q(new go),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new bo().generate(e),this._primaryTarget=new me(1,1,{format:D,type:C,magFilter:E,minFilter:E}),this._blendTargets=[new me(1,1,{format:D,type:C,magFilter:E,minFilter:E}),new me(1,1,{format:D,type:C,magFilter:E,minFilter:E})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let r=0;e.projectionMatrix.elements[15]>0&&(r=1),e.isEquirectCamera&&(r=2),t.setDefine("CAMERA_TYPE",r),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:r}=this,a=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(Ca),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(Ca,o),e.setRenderTarget(a),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=_s.call(this)),this._task.next())}},Pe=new N,za=new N,Nt=new jr,Ot=new ce,Rs=class extends H{constructor(e=512,t=512){super(new Float32Array(e*t*4),e,t,D,C,Fe,ae,ee,q,q),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:r}=this.image;for(let a=0;a<t;a++)for(let o=0;o<r;o++){za.set(t,r),Pe.set(a/t,o/r),Pe.x-=.5,Pe.y=1-Pe.y,Nt.theta=Pe.x*2*Math.PI,Nt.phi=Pe.y*Math.PI,Nt.radius=1,this.generationCallback(Nt,Pe,za,Ot);let i=4*(o*t+a);e[i+0]=Ot.r,e[i+1]=Ot.g,e[i+2]=Ot.b,e[i+3]=1}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}},ka=new I,Ps=class extends Rs{constructor(e=512){super(e,e),this.topColor=new ce().set(16777215),this.bottomColor=new ce().set(0),this.exponent=2,this.generationCallback=(t,r,a,o)=>{ka.setFromSpherical(t);let i=ka.y*.5+.5;o.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}},Fs=class extends ye{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}},Bs=class extends ye{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${Mr}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},Na=class{constructor(e){this._renderer=e,this._quad=new Q(new Bs)}generate(e,t=null,r=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let a=e.images[0],o=this._renderer,i=this._quad;t===null&&(t=4*a.height),r===null&&(r=2*a.height);let s=new me(t,r,{type:C,colorSpace:a.colorSpace}),l=a.height,c=Math.log2(l)-2,u=1/l,f=1/(3*Math.max(Math.pow(2,c),112));i.material.defines.CUBEUV_MAX_MIP=`${c}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=f,i.material.defines.CUBEUV_TEXEL_HEIGHT=u,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;let n=o.getRenderTarget(),d=o.autoClear;o.autoClear=!0,o.setRenderTarget(s),i.render(o),o.setRenderTarget(n),o.autoClear=d;let m=new Uint16Array(t*r*4),x=new Float32Array(t*r*4);o.readRenderTargetPixels(s,0,0,t,r,x),s.dispose();for(let p=0,v=x.length;p<v;p++)m[p]=K.toHalfFloat(x[p]);let h=new H(m,t,r,D,$);return h.minFilter=Pr,h.magFilter=q,h.wrapS=ae,h.wrapT=ae,h.mapping=Fe,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function Ds(e){return e.extensions.get("EXT_float_blend")}var $e=new N,_l=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){this._renderer=e,this._generator=new Tr,this._pathTracer=new Ea(e),this._queueReset=!1,this._clock=new $r,this._compilePromise=null,this._lowResPathTracer=new Ea(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Q(new Fs({map:null,transparent:!0,blending:le,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new N(1024,1024),this.rasterizeSceneCallback=(t,r)=>{this._renderer.render(t,r)},this.renderToCanvasCallback=(t,r,a)=>{let o=r.autoClear;r.autoClear=!1,a.render(r),r.autoClear=o},this.setScene(new Vr,new mt)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,r={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let a=this._generator;if(a.setObjects(e),this._buildAsync)return a.generateAsync(r.onProgress).then(o=>this._updateFromResults(e,t,o));{let o=a.generate();return this._updateFromResults(e,t,o)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,r=this._materials,a=this.textureSize,o=No(r);e.textures.setTextures(t,o,a.x,a.y),e.materials.updateFrom(r,o),this.reset()}updateLights(){let e=this.scene,t=this._renderer,r=this._pathTracer.material,a=Oo(e),o=ko(a);r.lights.updateFrom(a,o),r.iesProfiles.setTextures(t,o),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new Ps(16);let r=this._colorBackground;r.topColor.equals(e.background)||(r.topColor.set(e.background),r.bottomColor.set(e.background),r.update()),t.backgroundMap=r,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let r=new Na(this._renderer).generate(e.background);this._internalBackground=r,t.backgroundMap=r,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment)if(e.environment!==null)if(e.environment.isCubeTexture){let r=new Na(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(r)}else t.envMapInfo.updateFrom(e.environment);else t.environmentIntensity=0;this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,r){let{materials:a,geometry:o,bvh:i,bvhChanged:s}=r;this._materials=a;let l=this._pathTracer.material;return s&&(l.bvh.updateFrom(i),l.attributesArray.updateFrom(o.attributes.normal,o.attributes.tangent,o.attributes.uv,o.attributes.color),l.materialIndexAttribute.updateFrom(o.attributes.materialIndex)),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),r}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,r=this._renderer,a=this._clock,o=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,o.material.opacity=0,a.start());let i=a.getDelta()*1e3,s=a.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=s&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Ds(r),e.alpha=t.alpha,this.renderToCanvas){let l=this._renderer,c=this.minSamples;if(s>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?o.material.opacity=Math.min(o.material.opacity+i/this.fadeDuration,1):o.material.opacity=1),!this.enablePathTracing||this.samples<c||o.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let u=o.material.opacity;o.material.opacity=1-o.material.opacity,o.material.map=e.target.texture,o.render(l),o.material.opacity=u}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&o.material.opacity>0&&(o.material.opacity<1&&(o.material.blending=this.dynamicLowRes?_r:ct),o.material.map=t.target.texture,this.renderToCanvasCallback(t.target,l,o),o.material.blending=le)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._renderQuad.dispose(),this._renderQuad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize($e);let e=Math.floor(this.renderScale*$e.x),t=Math.floor(this.renderScale*$e.y);if(this._pathTracer.getSize($e),$e.x!==e||$e.y!==t){let r=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*r),Math.floor(t*r))}}}},Pl=class extends Hr{constructor(){super(),this.isEquirectCamera=!0}},Bl=class extends Lr{constructor(...e){super(...e),this.iesMap=null,this.radius=0}copy(e,t){return super.copy(e,t),this.iesMap=e.iesMap,this.radius=e.radius,this}},Cl=class extends qr{constructor(...e){super(...e),this.isCircular=!1}copy(e,t){return super.copy(e,t),this.isCircular=e.isCircular,this}},Cs=class extends st{constructor(){super({uniforms:{envMap:{value:null},blur:{value:0}},vertexShader:`

				varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}

			`,fragmentShader:`

				#include <common>
				#include <cube_uv_reflection_fragment>

				${Mr}

				uniform sampler2D envMap;
				uniform float blur;
				varying vec2 vUv;
				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					gl_FragColor = textureCubeUV( envMap, rayDirection, blur );

				}

			`})}},kl=class{constructor(e){this.renderer=e,this.pmremGenerator=new Ur(e),this.copyQuad=new Q(new Cs),this.renderTarget=new me(1,1,{type:C,format:D})}dispose(){this.pmremGenerator.dispose(),this.copyQuad.dispose(),this.renderTarget.dispose()}generate(e,t){let{pmremGenerator:r,renderTarget:a,copyQuad:o,renderer:i}=this,s=r.fromEquirectangular(e),{width:l,height:c}=e.image;a.setSize(l,c),o.material.envMap=s.texture,o.material.blur=t;let u=i.getRenderTarget(),f=i.autoClear;i.setRenderTarget(a),i.autoClear=!0,o.render(i),i.setRenderTarget(u),i.autoClear=f;let n=new Uint16Array(l*c*4),d=new Float32Array(l*c*4);i.readRenderTargetPixels(a,0,0,l,c,d);for(let x=0,h=d.length;x<h;x++)n[x]=K.toHalfFloat(d[x]);let m=new H(n,l,c,D,$);return m.minFilter=e.minFilter,m.magFilter=e.magFilter,m.wrapS=e.wrapS,m.wrapT=e.wrapT,m.mapping=Fe,m.needsUpdate=!0,s.dispose(),m}},Ol=class extends st{constructor(e){super({blending:le,transparent:!1,depthWrite:!1,depthTest:!1,defines:{USE_SLIDER:0},uniforms:{sigma:{value:5},threshold:{value:.03},kSigma:{value:1},map:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}

			`,fragmentShader:`

				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
				//  Copyright (c) 2018-2019 Michele Morrone
				//  All rights reserved.
				//
				//  https://michelemorrone.eu - https://BrutPitt.com
				//
				//  me@michelemorrone.eu - brutpitt@gmail.com
				//  twitter: @BrutPitt - github: BrutPitt
				//
				//  https://github.com/BrutPitt/glslSmartDeNoise/
				//
				//  This software is distributed under the terms of the BSD 2-Clause license
				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

				uniform sampler2D map;

				uniform float sigma;
				uniform float threshold;
				uniform float kSigma;
				uniform float opacity;

				varying vec2 vUv;

				#define INV_SQRT_OF_2PI 0.39894228040143267793994605993439
				#define INV_PI 0.31830988618379067153776752674503

				// Parameters:
				//	 sampler2D tex	 - sampler image / texture
				//	 vec2 uv		   - actual fragment coord
				//	 float sigma  >  0 - sigma Standard Deviation
				//	 float kSigma >= 0 - sigma coefficient
				//		 kSigma * sigma  -->  radius of the circular kernel
				//	 float threshold   - edge sharpening threshold
				vec4 smartDeNoise( sampler2D tex, vec2 uv, float sigma, float kSigma, float threshold ) {

					float radius = round( kSigma * sigma );
					float radQ = radius * radius;

					float invSigmaQx2 = 0.5 / ( sigma * sigma );
					float invSigmaQx2PI = INV_PI * invSigmaQx2;

					float invThresholdSqx2 = 0.5 / ( threshold * threshold );
					float invThresholdSqrt2PI = INV_SQRT_OF_2PI / threshold;

					vec4 centrPx = texture2D( tex, uv );
					centrPx.rgb *= centrPx.a;

					float zBuff = 0.0;
					vec4 aBuff = vec4( 0.0 );
					vec2 size = vec2( textureSize( tex, 0 ) );

					vec2 d;
					for ( d.x = - radius; d.x <= radius; d.x ++ ) {

						float pt = sqrt( radQ - d.x * d.x );

						for ( d.y = - pt; d.y <= pt; d.y ++ ) {

							float blurFactor = exp( - dot( d, d ) * invSigmaQx2 ) * invSigmaQx2PI;

							vec4 walkPx = texture2D( tex, uv + d / size );
							walkPx.rgb *= walkPx.a;

							vec4 dC = walkPx - centrPx;
							float deltaFactor = exp( - dot( dC.rgba, dC.rgba ) * invThresholdSqx2 ) * invThresholdSqrt2PI * blurFactor;

							zBuff += deltaFactor;
							aBuff += deltaFactor * walkPx;

						}

					}

					return aBuff / zBuff;

				}

				void main() {

					gl_FragColor = smartDeNoise( map, vec2( vUv.x, vUv.y ), sigma, kSigma, threshold );
					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <premultiplied_alpha_fragment>

					gl_FragColor.a *= opacity;

				}

			`}),this.setValues(e)}},Wl=class extends Gr{constructor(e){super(e),this.isFogVolumeMaterial=!0,this.density=.015,this.emissive=new ce,this.emissiveIntensity=0,this.opacity=.15,this.transparent=!0,this.roughness=1,this.metalness=0,this.setValues(e)}};export{kl as BlurredEnvMapGenerator,Ol as DenoiseMaterial,Jn as DynamicPathTracingSceneGenerator,Pl as EquirectCamera,Wl as FogVolumeMaterial,Ps as GradientEquirectTexture,Ea as PathTracingRenderer,Tr as PathTracingSceneGenerator,el as PathTracingSceneWorker,wo as PhysicalCamera,Is as PhysicalPathTracingMaterial,Bl as PhysicalSpotLight,Rs as ProceduralEquirectTexture,Cl as ShapedAreaLight,_l as WebGLPathTracer};

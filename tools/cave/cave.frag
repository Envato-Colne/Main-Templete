#version 300 es
precision highp float;
uniform vec2 uSize; uniform vec2 uJit; uniform float uDepthOnly;
out vec4 outColor;
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p,int o){float s=0.,a=.5;for(int i=0;i<o;i++){s+=n3(p)*a;p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float bump(float z,float c,float w){float t=(z-c)/w;return exp(-t*t);}
vec2 axis(float z){float b=max(z-13.,0.);return vec2(sin(z*.13+.4)*.5-.2+b*b*.0042+sin(z*.23)*.35*smoothstep(13.,25.,z),.55+sin(z*.17)*.18+b*.012);}
float tunnel(vec3 p){
 float r=3.9-1.15*bump(p.z,9.,1.3)+.7*bump(p.z,13.,2.2)-1.3*bump(p.z,18.,1.2)+.55*bump(p.z,22.,1.6)-1.25*bump(p.z,26.5,1.4)+.5*bump(p.z,30.5,1.7)-1.2*bump(p.z,35.,1.4)+.35*bump(p.z,39.,1.6)-1.35*bump(p.z,43.5,1.4)+.2*bump(p.z,47.,1.5)-1.65*bump(p.z,50.5,1.3);
 vec2 q=p.xy-axis(p.z); q.x*=mix(.72,.98,smoothstep(0.,12.,p.z)); 
 q.y*=q.y>0.?.8:1.05;
 return r-length(q);
}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float sandY(vec2 p){return -1.62+.22*sin(p.x*.35+p.y*.21)+.1*sin(p.y*.6+1.)+.022*sin(p.y*7.+sin(p.x*1.7)*1.3+n3(vec3(p*1.3,0.))*3.)+.03*fbm(vec3(p*2.2,1.),3);}
float rock(vec3 p){
 float t=tunnel(p);
 float c1=length((p.xz-vec2(-3.15,7.2))*vec2(1.,.8))-.75-.22*sin(p.y*1.1+1.);
 float c2=length((p.xz-vec2(3.0,12.6))*vec2(1.,.8))-.6-.2*sin(p.y*1.3);
 float d=smin(t,min(c1,c2),.9);
 vec3 w=p*vec3(.42,.5,.3); vec3 ww=vec3(n3(w+3.),n3(w+11.),n3(w+27.));
 float big=fbm(w*1.1+ww*1.5,4)-.47;
 float y=p.y+.8*(ww.x-.5)+p.x*.16+.5*(n3(p*.55)-.5);
 float flute=1.-abs(2.*n3(vec3(p.x*.55,y*1.9,p.z*.34)+ww*1.6)-1.);
 float lay=fbm(vec3(p.x*.22,y*6.5,p.z*.22),3)-.45;
 float arches=max(max(max(bump(p.z,9.,1.5),bump(p.z,18.,1.6)),max(bump(p.z,26.5,1.6),bump(p.z,35.,1.6))),max(bump(p.z,43.5,1.6),bump(p.z,50.5,1.8)));
 float calm=1.-.62*arches;
 d-=(big*1.55+(flute*flute-.35)*.42+lay*.17)*calm;
 d-=(fbm(p*vec3(4.,9.,4.),3)-.45)*.055;
 return max(d,p.z-52.5-.7*n3(p*.6));
}
float map(vec3 p){return min(rock(p)*.62,(p.y-sandY(p.xz))*.8);}
float march(vec3 o,vec3 d,float mx){float t=.05;for(int i=0;i<300;i++){float h=map(o+d*t);if(h<.0012*t+.0008||t>mx)break;t+=h;}return t;}
vec3 norm(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));}
float shade(vec3 o,vec3 l,float k){float L=length(l);vec3 d=l/L;float r=1.,t=.06;for(int i=0;i<56;i++){float h=map(o+d*t);r=min(r,k*h/t);t+=clamp(h,.03,.6);if(r<.004||t>L)break;}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
float haze(vec3 o,vec3 l,float k){float L=length(l);vec3 d=l/L;float r=1.,t=.1;for(int i=0;i<18;i++){float h=map(o+d*t);r=min(r,k*h/t);t+=clamp(h,.12,1.4);if(r<.01||t>L)break;}return clamp(r,0.,1.);}
float occ(vec3 p,vec3 n){float s=0.,a=1.;for(int i=1;i<=6;i++){float h=.03+.16*float(i*i)*.22;s+=(h-map(p+n*h)/.7)*a;a*=.72;}return clamp(1.-1.05*s,0.,1.);}
const vec3 L1=vec3(.6,2.2,55.),L2=vec3(1.3,3.3,5.6),L3=vec3(-.9,2.9,14.2),L4=vec3(.5,2.0,22.6),L5=vec3(1.2,2.4,31.),L6=vec3(1.9,2.6,39.5);
vec3 sky(vec3 d){float y=d.y;vec3 c=mix(vec3(1.15,.78,.55),vec3(.32,.62,1.05),smoothstep(-.02,.13,y));c=mix(c,vec3(.08,.2,.52),smoothstep(.1,.5,y));c+=vec3(1.3,.75,.4)*exp(-abs(y-.01)*26.);return c*.78;}
vec3 lit(vec3 p,vec3 n,vec3 v,vec3 alb,float gl){
 float ao=occ(p,n);vec3 c=vec3(0.);
 vec3 amb=mix(vec3(.004,.012,.04),vec3(.014,.04,.115),n.y*.5+.5);amb*=1.+2.2*smoothstep(4.,40.,p.z);
 c+=alb*amb*ao*2.4;
 for(int i=0;i<6;i++){
  vec3 lp=i==0?L1:i==1?L2:i==2?L3:i==3?L4:i==4?L5:L6;
  vec3 lc=i==0?vec3(1.5,1.02,.78)*44.:i==1?vec3(.14,.4,1.)*9.5:i==2?vec3(.16,.6,1.2)*17.:i==3?vec3(.4,.8,1.2)*12.:i==4?vec3(.35,.75,1.2)*10.:vec3(.6,.85,1.15)*9.;
  vec3 l=lp-p;float D=dot(l,l);vec3 ld=l/sqrt(D);
  float nl=dot(n,ld);float wrap=max(nl*.82+.18,0.);
  float s=nl>-.2?shade(p+n*.03,l,i==0?18.:7.):0.;
  float fo=1./(1.+D*(i==0?.35:.75));
  vec3 hv=normalize(ld-v);float sp=pow(max(dot(n,hv),0.),42.)*gl;
  c+=lc*fo*(alb*wrap+sp*max(nl,0.))*mix(.06,1.,s)*mix(.5,1.,ao);
 }
 float f=pow(1.-max(dot(n,-v),0.),4.);c+=f*ao*gl*vec3(.05,.13,.3)*.8;
 return c;
}
void main(){
 vec2 uv=(gl_FragCoord.xy+uJit-.5*uSize)/uSize.y;
 vec3 o=vec3(-.15,-.1,-2.2);vec3 d=normalize(vec3(uv.x*1.12,uv.y*1.12+.035,1.));
 float t=march(o,d,110.);vec3 p=o+d*t;
 bool hit=t<110.;
 if(uDepthOnly>.5){float z=hit?p.z+2.2:90.;float v=clamp((1./z-1./80.)/(1./3.2-1./80.),0.,1.);outColor=vec4(vec3(pow(v,.6)),1.);return;}
 vec3 c;
 if(hit){
  bool sand=(p.y-sandY(p.xz))*.8<rock(p)*.62;
  vec3 n=norm(p,.0016*t+.002);
  if(p.z>53.){c=mix(vec3(.5,.42,.45),vec3(.95,.66,.48),clamp(n.y*.4+.3*sin(p.x*.3),0.,1.))*(.45+.5*max(dot(n,normalize(vec3(.3,.4,1.))),0.));c=mix(c,sky(vec3(0.,.01,1.)),1.-exp(-(p.z-53.)*.035));}
  else{
   float y=p.y+p.x*.16+.5*n3(p*.55);
   vec3 a=mix(vec3(.4,.29,.24),vec3(.68,.52,.43),fbm(vec3(p.x*.3,y*5.,p.z*.3),4)*1.3-.15);
   a*=.72+.56*fbm(p*vec3(9.,22.,9.),3);
   float gl=.34;
   if(sand){a=vec3(.6,.47,.38)*(.82+.3*h3(floor(p*130.)));gl=.05;}
   c=lit(p,n,d,a,gl);if(sand)c*=mix(.5,1.15,smoothstep(1.,9.,p.z));
  }
 }else c=sky(d);
 float end=min(t,52.);vec3 fog=vec3(0.);float j=h3(vec3(gl_FragCoord.xy,uJit.x*91.));
 for(int i=0;i<34;i++){float s=(float(i)+j)/34.*end;vec3 q=o+d*s;
  float dens=.6+.8*n3(q*vec3(.7,.9,.5));
  vec3 a=L3-q,b=L4-q,e=L1-q,g=L2-q,k=L5-q,m=L6-q;
  fog+=dens*(vec3(.2,.55,1.)*haze(q,a,5.)/(1.+dot(a,a)*.6)*1.1+vec3(.4,.8,1.2)*haze(q,b,5.)/(1.+dot(b,b)*.6)*1.1+vec3(1.1,.95,.9)*haze(q,e,9.)/(1.+dot(e,e)*.12)*.55+vec3(.1,.25,.65)*haze(q,g,5.)/(1.+dot(g,g)*.9)*.35+vec3(.35,.75,1.2)*haze(q,k,5.)/(1.+dot(k,k)*.6)*.9+vec3(.6,.85,1.15)*haze(q,m,5.)/(1.+dot(m,m)*.6)*.8);}
 c+=fog*end/34.*.06;c*=mix(.5,1.,smoothstep(1.15,.35,length(uv*vec2(.78,1.15))));
 outColor=vec4(c,1.);
}

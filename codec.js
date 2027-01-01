/* ---------- Link: the whole card is packed after the #, which browsers never send to a server ----------
   Text is squeezed by guessing each next letter from what came before, warmed up on PRIMER.
   PRIMER, MORE and squeeze() must never change: every link already sent depends on them. For a new format, add a new version number.
   Links starting 1, 2 and 3 are the three formats so far. New cards use 3. */
const PRIMER="Friend\u0001Jia Wei\u0001Happy New Year! Praying that 2027 will be a year of growing in Christ, standing firm in the truth and loving others well. Thank you for serving so faithfully this year. I am so thankful for you and your friendship.\u0000Sarah Tan\u0001Daniel Lim\u0001Happy New Year!! Thanks for everything this year, I really appreciate you. Hope you have a great year ahead and get lots of good rest. See you soon! Let's catch up when you are free.\nGod bless you and your family \u{1F389}\u{1F436}\u2764\uFE0F\u0000Joshua Wong\u0001Rachel Lee\u0001Hi! Wishing you a blessed new year. May the Lord keep you and give you joy, peace and strength in the coming year. It has been such a joy to serve with you in CF. Keep going, don't give up! Press on and stay loyal to Jesus.\u0000Grace\u0001Ben\u0001Hey bro, happy new year \u{1F602} thank you for always being there for me. I'm praying for you as you start the new semester. All the best for your exams and assignments! Can't wait to see what God will do through RUF and our campus.\u0000Michelle Ng\u0001Hannah Chan\u0001Dear sister, thank you for your love, your encouragement and your prayers. You have been a huge blessing to me and to the whole team. Remember that God is good and He is faithful, and nothing can separate us from His love. Love you lots! \u{1F64F}\u{1F60A}\u0000Ashley\u0001Sam\u0001Selamat Tahun Baru! Semoga Tuhan memberkati kamu. \u65B0\u5E74\u5FEB\u4E50! \u795D\u4F60\u65B0\u7684\u4E00\u5E74\u5E73\u5B89\u559C\u4E50\uFF0C\u8EAB\u4F53\u5065\u5EB7\u3002\u611F\u8C22\u4F60\uFF01\u0000Pastor\u0001Christopher\u0001Thank you for teaching us the Word of God and for caring for us this past year. I hope that we will continue to grow together and learn more about Him. Looking forward to 2027 with you all. Have a wonderful time with your family and friends!\u0000";
const MORE="Mum\u0001Dad\u0001Happy New Year! I love you very much. Thank you for taking care of me and for always supporting me. Let's spend more time together this year!\u0000Aaron\u0001Joanne\u0001Thanks for being such a good friend to me. I really enjoyed our conversations and all the laughs we had. I know this year was not easy but you did so well. I'm so proud of you! Let's hang out soon okay? Miss you!! \u2764\uFE0F\u0000Team\u0001Esther\u0001Hi everyone, thank you for all your hard work this year! It was really fun working with you guys. Here's to more good memories, more makan and less stress in 2027 haha. Rest well during the holidays and see you at RUF HQ!\u0000Kevin Lim\u0001Nathan\u0001Yo! Happy new year bro. Hope you are doing well. Sorry for the late reply lah, been so busy with work. Jom yum cha when you're back in KL? My treat. Don't forget to eat and sleep properly. Take care!\u0000Pei Shan\u0001Jun Hao\u0001Thank you for the way you have shown me Christ's love. I'm grateful that we get to walk together as brothers and sisters. May we keep running the race with our eyes fixed on Jesus, trusting in His promises. \"His mercies are new every morning; great is your faithfulness.\" Lamentations 3:22-23\u0000Xin Yi\u0001Caleb\u0001Happy New Year 2027! New year, new beginning. I pray that God will give you wisdom in your studies and your job, and that you will find rest in Him. If you need anything just let me know, I'm always here. Have fun and enjoy your break!\u0000";
function squeeze(dec,src,v3){
  /* src/out are byte lists. Only + - * / and whole numbers are used, so every phone gets the same answer. */
  const M=new Map(),hist=[],out=[],top=v3?4:5,keep=v3?3:1;let word='',lo=0,hi=4294967295,val=0,pos=0;
  const next=()=>pos<src.length?src[pos++]:(pos++,0);
  if(dec)for(let i=0;i<4;i++)val=val*256+next();
  const code=(bit,P)=>{
    const r=hi-lo,mid=lo+Math.floor(r/65536)*P+Math.floor((r%65536)*P/65536);
    if(dec)bit=val<=mid?1:0;
    if(bit)hi=mid;else lo=mid+1;
    while(Math.floor(lo/16777216)===Math.floor(hi/16777216)){if(!dec)out.push(Math.floor(lo/16777216));lo=(lo%16777216)*256;hi=(hi%16777216)*256+255;if(dec)val=(val%16777216)*256+next()}
    return bit;
  };
  const byte=(b,live)=>{
    const ctx=[];let h='';for(let o=0;o<=top;o++){if(v3&&o===4)ctx.push('w'+word+'|');ctx.push(o+h+'|');h+=String.fromCharCode(hist[hist.length-1-o]||0)}
    let n=1;
    for(let i=7;i>=0;i--){
      let p=.5;const cell=ctx.map(c=>{const k=c+n;let v=M.get(k);if(!v)M.set(k,v=[0,0]);return v});
      cell.forEach((v,o)=>{const t=v[0]+v[1],k=!o?2:!v3?.35:v[0]&&v[1]?7:3;if(t)p=(p*k+v[1])/(t+k)});
      let bit=b>>i&1;if(live)bit=code(bit,Math.max(24,Math.min(65512,Math.floor(p*65536))));
      for(const v of cell){v[bit]+=1;if(v[1-bit]>keep)v[1-bit]=v[1-bit]/2+keep/2}
      n=n*2+bit;
    }
    n-=256;hist.push(n);word=n>127||n===39||(n>64&&n<91)||(n>96&&n<123)?word+String.fromCharCode(n>64&&n<91?n+32:n):'';return n;
  };
  for(const b of new TextEncoder().encode(v3?PRIMER+MORE:PRIMER))byte(b,false);
  return {byte:b=>byte(b,true),raw:(v,w)=>{let n=0;for(let i=w-1;i>=0;i--)n=n*2+code(Math.floor(v/2**i)%2,32768);return n},over:()=>pos>src.length+8,
    end(){for(let k=1;k<=4;k++){const u=2**(32-8*k),c=Math.ceil(lo/u)*u;if(c<=hi){for(let i=0;i<k;i++)out.push(Math.floor(c/2**(24-8*i))%256);break}}while(out.length&&!out[out.length-1])out.pop();return out}};
}
const MAX=12,AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-.',KEYS='dhfybpwsekgc';
const sum=u=>{let h=7;for(const b of u)h=(h*31+b)%1296;return h.toString(36).padStart(2,'0')};
const tick=o=>AB[parseInt(sum(o),36)%62];
function pack(c){
  const q=squeeze(false,[],true),u=[...new TextEncoder().encode([c.t,c.f,c.m].join('\u0001'))];
  for(const b of u)q.byte(b);q.byte(0);q.raw(c.s.length,4);
  for(const s of c.s){q.raw(KEYS.indexOf(s.k),4);q.raw(Math.round(s.x/100*127),7);q.raw(Math.round(s.y/100*127),7);q.raw(Math.round((((s.r%360)+360)%360)/5.625)%64,6);q.raw(Math.round((s.z-.5)*12),5)}
  const o=q.end();let t='';for(let i=0;i<o.length;i+=3){const n=o[i]*65536+(o[i+1]||0)*256+(o[i+2]||0);t+=AB[n>>18]+AB[n>>12&63]+(i+1<o.length?AB[n>>6&63]:'')+(i+2<o.length?AB[n&63]:'')}
  return '3'+t+tick(o);
}
function unpack(h){
  try{
    if(h[0]==='1')return unpack1(h);
    const v3=h[0]==='3',end=v3?-1:-2;if(!v3&&h[0]!=='2'||!/^[\w.-]+$/.test(h))return null;
    const t=h.slice(1,end),o=[];for(let i=0;i<t.length;i+=4){const q=t.slice(i,i+4);let n=0;for(let j=0;j<4;j++)n=n*64+(j<q.length?AB.indexOf(q[j]):0);o.push(n>>16&255);if(q.length>2)o.push(n>>8&255);if(q.length>3)o.push(n&255)}
    if((v3?tick(o):sum(o))!==h.slice(end))return null;
    const d=squeeze(true,o,v3),u=[];for(let b;(b=d.byte(0));){u.push(b);if(u.length>2000||d.over())return null}
    const [to,f,m]=new TextDecoder().decode(new Uint8Array(u)).split('\u0001'),s=[];
    for(let n=Math.min(MAX,d.raw(0,4));n--;){const k=KEYS[d.raw(0,4)],x=d.raw(0,7)/1.27,y=d.raw(0,7)/1.27,r=d.raw(0,6)*5.625,z=d.raw(0,5)/12+.5;if(k)s.push({k,x,y,r,z})}
    const c={t:to,f,m:m||'',s};return v3&&pack(c)!==h?null:c;
  }catch(e){return null}
}
/* links sent before the short format */
function unpack1(h){
  if(!h.endsWith('z'))return null;
  const u=Uint8Array.from(atob(h.slice(3,-1).replace(/-/g,'+').replace(/\./g,'/')),x=>x.charCodeAt(0));
  if(sum(u)!==h.slice(1,3))return null;
  const [t,f,m,st]=new TextDecoder().decode(u).split('\u0001'),s=[];
  for(let i=0;i+9<=st.length&&s.length<MAX;i+=9){const n=j=>parseInt(st.substr(i+j,2),36);if(KEYS.includes(st[i]))s.push({k:st[i],x:n(1)/10,y:n(3)/10,r:n(5),z:n(7)/100})}
  return {t,f,m,s};
}

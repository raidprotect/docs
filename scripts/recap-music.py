"""Musique du récap : partition + synthèse. Tout est calculé ici, aucun échantillon externe.
100 BPM, ré mineur, 8 mesures (19,2 s). Chaque piste boucle sans couture : les fins de notes et la réverbération repassent au début."""
import numpy as np, subprocess, sys, os
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
SR=44100; BPM=100; B=60/BPM; BAR=4*B; rng=np.random.default_rng(7)
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
N=lambda s:int(round(s*SR))
NAMES={'C':0,'C#':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'Bb':10,'B':11}
def hz(n): return 440*2**((NAMES[n[:-1]]+12*(int(n[-1])+1)-69)/12)
def t_(d): return np.arange(N(d))/SR
def lp(x,f,o=2): return sosfilt(butter(o,min(f,SR*.45),'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def fade(x,a=.003,r=.01):
    x=x.copy(); n=min(N(a),len(x)); m=min(N(r),len(x))
    x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m); return x
def saw(f,t,k=24):
    y=np.zeros_like(t); ph=rng.random()
    for h in range(1,k+1):
        if f*h>16000: break
        y+=np.sin(2*np.pi*(f*h*t+ph*h))/h
    return y*.6
class Track:
    def __init__(s,bars,loop=True): s.n=N(bars*BAR); s.loop=loop; s.x=np.zeros((2,s.n))
    def add(s,beat,sig,g=1,pan=0):
        i=N(beat*B); l,r=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)
        if not s.loop: sig=sig[:max(0,s.n-i)]; s.x[0,i:i+len(sig)]+=sig*g*l*1.41; s.x[1,i:i+len(sig)]+=sig*g*r*1.41; return
        idx=(i+np.arange(len(sig)))%s.n
        np.add.at(s.x[0],idx,sig*g*l*1.41); np.add.at(s.x[1],idx,sig*g*r*1.41)
    def verb(s,d=1.6,wet=.25,lo=300,hi=6000):
        n=N(d); e=np.exp(-np.arange(n)/SR*(6/d))
        for c in (0,1):
            ir=bp(rng.standard_normal(n),lo,hi)*e; ir/=np.sqrt((ir**2).sum())
            if s.loop:
                k=np.zeros(s.n); k[:min(n,s.n)]=ir[:s.n]; w=np.fft.irfft(np.fft.rfft(s.x[c])*np.fft.rfft(k),s.n)
            else: w=fftconvolve(s.x[c],ir)[:s.n]
            s.x[c]+=wet*w
        return s
    def echo(s,beats=.75,fb=.4,wet=.35,taps=5):
        d=s.x.copy(); g=wet
        for k in range(1,taps+1):
            r=np.roll(d,N(beats*B)*k,axis=1); 
            if not s.loop: r[:,:N(beats*B)*k]=0
            s.x+=g*(r[::-1] if k%2 else r); g*=fb
        return s

# ---------- Instruments ----------
def pluck(f,d=.5,cut=1800,res=1.0):
    t=t_(d); y=saw(f,t,18); out=np.zeros_like(y)
    for c,dec in ((cut,9),(cut*.45,4)): out+=lp(y,c)*np.exp(-t*dec)
    return fade(out*.5)
def bell(f,d=2.2,b=1.0):
    t=t_(d); m=np.sin(2*np.pi*f*3.5*t)*np.exp(-t*7)*1.6*b
    return fade((np.sin(2*np.pi*f*t+m)*np.exp(-t*2.4)+.35*np.sin(2*np.pi*f*2.0*t)*np.exp(-t*4)+.12*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*11))*.5,.002,.1)
def epiano(f,d=.9):
    t=t_(d); m=np.sin(2*np.pi*f*t)*np.exp(-t*4)*1.1+.5*np.sin(2*np.pi*f*14*t)*np.exp(-t*25)*.4
    return fade(np.sin(2*np.pi*f*t+m)*np.exp(-t*3.2)*.5,.003,.08)
def bass(f,d=.3,cut=1150,drive=2.4):
    t=t_(d); y=saw(f,t,20)*.6+np.sin(2*np.pi*f*t)*.9
    env=np.exp(-t*3.2); y=lp(y,cut)*env+.35*lp(y,cut*2.2)*np.exp(-t*16)
    return fade(np.tanh(y*drive)/drive,.004,.03)
def muted(f,d=.32):
    t=t_(d); y=np.sin(2*np.pi*f*t)+.7*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.45*np.sin(6*np.pi*f*t)*np.exp(-t*13)+.25*np.sin(10*np.pi*f*t)*np.exp(-t*20)
    return fade(np.tanh(y*1.5)*np.exp(-t*8.5)*.7,.004,.03)
def lead(f,d=.5):
    t=t_(d); v=1+.004*np.sin(2*np.pi*5.2*t)*np.clip(t*3-.3,0,1)
    ph=2*np.pi*np.cumsum(f*v)/SR; y=sum(np.sin(ph*h)/h for h in (1,3,5,7))+.4*np.sin(ph*.5)
    return fade(lp(y,2600)*np.minimum(1,np.exp(-(t-.05)*1.8))*.42,.012,.06)
def pad(fs,d):
    t=t_(d); L=np.zeros_like(t); R=np.zeros_like(t)
    for f in fs:
        for det in (-.0045,.0,.0045): L+=saw(f*(1+det),t,14); R+=saw(f*(1-det*1.15),t,14)
    env=np.minimum(1,t/.7)*np.minimum(1,(d-t)/.9)
    return [lp(x,850)*env*.12 for x in (L,R)]
def kick(g=1,f0=48,d=.42):
    t=t_(d); f=f0+125*np.exp(-t*42); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)
    c=lp(rng.standard_normal(len(t)),4500)*np.exp(-t*260)*.35
    return fade(np.tanh((y*1.5+c))*g*.85,.001,.04)
def clap():
    t=t_(.3); n=bp(rng.standard_normal(len(t)),900,5200); e=np.exp(-t*20)*.8
    for o in (0,.011,.022): e+=np.where(t>=o,np.exp(-(t-o)*170),0)*.8
    return fade(n*e*.5,.001)
def hat(d=.05,g=1): t=t_(d+.03); return fade(hp(rng.standard_normal(len(t)),7500)*np.exp(-t*(3.2/d))*.35*g,.001)
def tom(f,d=.55):
    t=t_(d); y=np.sin(2*np.pi*np.cumsum(f*(1+.7*np.exp(-t*22)))/SR)*np.exp(-t*6.5)
    return fade(np.tanh(y*1.7+lp(rng.standard_normal(len(t)),2200)*np.exp(-t*70)*.3)*.75,.001,.05)
def tick(f=2100): t=t_(.06); return fade((np.sin(2*np.pi*f*t)*.6+hp(rng.standard_normal(len(t)),4000)*.25)*np.exp(-t*95),.0005)
def boom(d=2.4,f0=38):
    t=t_(d); y=np.sin(2*np.pi*np.cumsum(f0+95*np.exp(-t*9))/SR)*np.exp(-t*1.9); h=np.tanh(y*3)*.35
    n=lp(rng.standard_normal(len(t)),1800)*np.exp(-t*7)*.5
    return fade(np.tanh(y*1.2+h+n)*.95,.001,.3)
def crash(d=2.6): t=t_(d); return fade(hp(rng.standard_normal(len(t)),3500)*np.exp(-t*2.4)*.22,.001,.4)
def riser(d,a=300,b=6500,g=1):
    n=N(d); x=rng.standard_normal(n); out=np.zeros(n); K=48; w=n//K+1
    for k in range(K):
        s=slice(k*w,min(n,(k+1)*w+w)); c=a*(b/a)**(k/K); seg=bp(x[s],c*.6,min(c*1.6,18000)); m=len(seg)
        out[s]+=seg*(np.bartlett(m) if m>2 else 0)
    p=np.linspace(0,1,n); t=np.arange(n)/SR; s=np.sin(2*np.pi*np.cumsum(110*2**(p*2))/SR)*.18
    return fade((out*.9+s)*p**2.1*g,.01,.012)

# ---------- Partition ----------
CH=[('D',['D3','A3','C4','E4','F4']),('Bb',['Bb2','F3','A3','C4','D4']),('F',['F3','C4','G4','A3','E4']),('C',['C3','G3','D4','E4','Bb3']),
    ('D',['D3','A3','C4','E4','F4']),('Bb',['Bb2','F3','A3','C4','D4']),('G',['G2','F3','A3','Bb3','D4']),('A',['A2','G3','D4','E4','C#4'])]
LOW={'D':'D2','Bb':'Bb1','F':'F2','C':'C2','G':'G1','A':'A1'}
UP=lambda n:n[:-1]+str(int(n[-1])+1)
THEME=[(0,'D5',.7),(.75,'F5',.7),(1.5,'A5',.9),(2.5,'G5',.5),(3,'F5',.9),
 (4,'F5',.7),(4.75,'D5',.7),(5.5,'F5',.9),(6.5,'E5',.5),(7,'D5',.9),
 (8,'C5',.7),(8.75,'F5',.7),(9.5,'A5',.9),(10.5,'C6',.5),(11.25,'A5',.7),
 (12,'G5',1.3),(13.5,'E5',.9),(14.5,'G5',.5),(15.25,'E5',.7),
 (16,'D5',.7),(16.75,'F5',.7),(17.5,'A5',.9),(18.5,'D6',.5),(19,'C6',.9),
 (20,'A5',.7),(20.75,'F5',.7),(21.5,'D5',.9),(22.5,'F5',.5),(23.25,'A5',.7),
 (24,'Bb5',.7),(24.75,'A5',.7),(25.5,'G5',.9),(26.5,'D5',.5),(27.25,'F5',.7),
 (28,'E5',1.8),(30,'A5',.9),(31,'C#5',.9)]
T={}
x=Track(8)
for b,(r,c) in enumerate(CH):
    L,R=pad([hz(n) for n in c],BAR+.9); x.add(b*4,L,1,-.9); x.add(b*4,R,1,.9)
T['pad']=x.verb(2.4,.35)
x=Track(8)                                    # l'attente : basses étouffées
for b,(r,c) in enumerate(CH):
    for p,g in ((0,1),(.75,.55),(1.5,.8),(2.5,.6),(3,.85)): x.add(b*4+p,muted(hz(LOW[r] if p!=2.5 else UP(LOW[r]))),g)
T['pulse']=x.verb(.7,.12,120,2500)
x=Track(8)                                    # horloge et petites notes d'attente
for q in range(64): x.add(q*.5,tick(2300 if q%4==0 else 1750),(.5 if q%2==0 else .22),.45 if q%2 else -.45)
for p,n in ((3.5,'A5'),(7,'F5'),(7.5,'D5'),(11.5,'C6'),(15,'G5'),(15.5,'E5'),(19.5,'A5'),(23,'D6'),(23.5,'A5'),(27.5,'Bb5'),(30.5,'E5'),(31,'A5')): x.add(p,bell(hz(n),1.4,.6),.5,.3)
T['tick']=x.verb(1.8,.4)
x=Track(8)
for b,(r,c) in enumerate(CH):
    lo=LOW[r]
    for p,n,g,d in ((0,lo,1,.34),(.75,lo,.7,.2),(1.25,UP(lo),.6,.16),(1.5,lo,.9,.3),(2.25,lo,.75,.2),(2.75,UP(lo),.65,.16),(3,lo,.85,.22),(3.5,UP(lo),.6,.2)): x.add(b*4+p,bass(hz(n),d+.1),g)
T['bass']=x
x=Track(8)                                    # nappe de basse, commune à tous les chapitres
for b,(r,c) in enumerate(CH):
    f=hz(LOW[r]); f=f/2 if f>70 else f; t=t_(BAR+.25)
    y=np.sin(2*np.pi*f*t)+.75*np.sin(4*np.pi*f*t)+.5*np.sin(6*np.pi*f*t)+.25*np.sin(8*np.pi*f*t)
    x.add(b*4,fade(np.tanh(y*.9)*np.minimum(1,.72+.28*np.sin(np.pi*t/B-1.2)**2),.05,.25),.7)
T['sub']=x
x=Track(4)
for q in range(16):
    x.add(q,kick(),1)
    if q%2: x.add(q,clap(),.75,.05)
x.add(15.75,kick(.7),.7); x.add(7.5,kick(.6),.6)
T['beat']=x.verb(.5,.08,400,6000)
x=Track(4)
for q in range(64): x.add(q*.25,hat(.028,1),(.62 if q%4==0 else .3 if q%2 else .45)*(1+.12*rng.standard_normal()),(-.35 if q%2 else .35))
for q in range(16): x.add(q+.5,hat(.14,1),.75,.1)
T['hats']=x
x=Track(8)
for b,(r,c) in enumerate(CH):
    ns=sorted({hz(n) for n in c}); ns=[f*2 for f in ns[1:]]; pat=[0,2,1,3,2,0,3,1,2,3,0,2,1,3,2,3]
    for s in range(16): x.add(b*4+s*.25,pluck(ns[pat[s]%len(ns)]*(2 if s in(7,14) else 1),.42,1500+900*np.sin(2*np.pi*(b*16+s)/128)),.55+(.25 if s%4==0 else 0),.5*np.sin(s*1.3))
T['arp']=x.echo(.75,.42,.3).verb(1.4,.2)
x=Track(8)
for p,n,d in THEME: x.add(p,bell(hz(n)),.9,.12*np.sin(p))
T['bells']=x.echo(.75,.35,.22,4).verb(2.2,.35)
x=Track(8)
for p,n,d in THEME:
    x.add(p,lead(hz(n)/2,d*B*.95+.06),.8)
for p,n,d in ((3.75,'A4',.3),(11.75,'G4',.3),(19.75,'E5',.3),(27.75,'D5',.3)): x.add(p,lead(hz(n),d),.5)
T['lead']=x.echo(.5,.3,.2,3).verb(1.2,.18)
x=Track(8)
for b,(r,c) in enumerate(CH):
    for p,g in ((.5,.8),(1.5,.65),(2.75,.85),(3.5,.5)):
        for k,n in enumerate(c[1:]): x.add(b*4+p,epiano(hz(n)*(2 if hz(n)<230 else 1),.55),g*.42,(-.5+k*.33))
T['keys']=x.verb(1.1,.2)
x=Track(4)                                    # tension : toms et caisse à contretemps
for b in range(4):
    for p,f,g in ((0,62,1),(.75,62,.6),(1.5,82,.8),(2.5,62,.9),(2.75,98,.55),(3.25,82,.7)): x.add(b*4+p,tom(f),g,(f-80)/70)
    x.add(b*4+2,clap(),.9)
for s in range(8): x.add(14+s*.25,clap(),.15+.07*s,.3)
T['break']=x.verb(.9,.18,200,5000)
x=Track(8)                                    # après la chute : « doum, doum, doum »
for b,(r,c) in enumerate(CH):
    f=hz(LOW[r]); f=f/2 if f>60 else f
    t=t_(BAR*.96); y=sum(saw(f*2*(1+d),t,16) for d in(-.006,0,.006)); wob=.5+.5*np.sin(2*np.pi*t/(B*1.5)-1.2)
    y=(lp(y,320)*(1-wob*.5)+lp(y,1200)*wob*.8)*.6+np.sin(2*np.pi*f*t)*.6
    x.add(b*4,fade(np.tanh(y*1.4)*.62,.01,.1),.8)
    for p,g in ((0,1),(.75,.8),(1.5,.95),(3.25,.6)): x.add(b*4+p,kick(1,44,.5),g)
    x.add(b*4+2,clap(),.7); x.add(b*4+2,tom(98,.4),.5)
T['deep']=x.verb(.6,.08,200,5000)

# ---------- La bascule : 7,2 s calées sur l'animation (2,4 s, 4,2 s, 7,2 s) ----------
x=Track(4,loop=False)
def doum(f,d):                                 # le coup, plus une note de basse qui s'entend aussi sur de petites enceintes
    t=t_(d); y=np.sin(2*np.pi*f*t)+.8*np.sin(4*np.pi*f*t)+.45*np.sin(6*np.pi*f*t)+.25*np.sin(8*np.pi*f*t)
    return fade(np.tanh(y*1.6)*np.exp(-t*3.2)*.8,.004,.05)
for p,f in ((0,41),(1,41),(2,41)): x.add(p,boom(1.1,f),1.15); x.add(p,tom(66,.5),.9); x.add(p,doum(hz('D2'),.58),1.1)
x.add(3,boom(.5,46),.8); x.add(3,doum(hz('F2'),.3),.9); x.add(3.25,tom(82,.25),.5); x.add(3.5,tom(98,.25),.55)
x.add(.5,riser(3.35*B,250,7000,1.0),.6)
x.add(4,boom(2.6,36),1.15); x.add(4,doum(hz('D2'),1.6),1); x.add(4,crash(),1,.2)
for k,n in enumerate(('D3','A3','D4','F4','A4')): x.add(4,pluck(hz(n),1.6,2600),.6,-.5+k*.25)
w=riser(2.6*B,5000,350,1.0)[::-1]; x.add(4.3,w,.22)
x.add(7,boom(1.6,46),1.1); x.add(7,doum(hz('Bb1'),1.6),1); x.add(7,crash(1.6),.6,-.2)
for k,n in enumerate(('Bb2','F3','D4','F4','A4')): x.add(7,pluck(hz(n),1.6,2400),.55,-.5+k*.25)
for s in range(18):
    n=['D4','F4','A4','C5','D5','F5'][s%6]; x.add(7+s*.25,pluck(hz(n)*(2 if s>=12 else 1),.35,900+180*s),.22+.02*s,.6*(-1)**s)
for p in np.concatenate([np.arange(8,10,.5),np.arange(10,11,.25),np.arange(11,11.6,.125)]): x.add(p,clap(),.2+.13*(p-8),.1)
x.add(8,riser(3.6*B,300,9000,1.1),.75)
x.add(12,boom(2.4,36),1); x.add(12,crash(),1)
for p,d,c,f in ((2.5,5,('D3','A3','D4','F4'),36.7),(6.5,5.7,('Bb2','F3','A3','D4'),58.3)):   # nappe et basse tenues : jamais de vide
    L,R=pad([hz(n) for n in c],d*B+.5); x.add(p,L,2.6,-.8); x.add(p,R,2.6,.8)
    t=t_(d*B); x.add(p,fade((np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t)+.3*np.sin(6*np.pi*f*t))*.3,.5,.4),1)
T['finale']=x.verb(1.8,.22)
x=Track(1,loop=False); x.add(0,boom(1.8,40),.9); x.add(0,crash(1.8),.8)
T['start']=x.verb(1.2,.2)

# ---------- Sons de sortie ----------
x=Track(1.5,loop=False)                        # « Rejoindre la bêta » : ça monte et ça s'envole
for k,n in enumerate(('F3','C4','F4','A4','C5','F5','G5','C6')): x.add(k*.2,pluck(hz(n),1.2,2600+300*k),.6-.03*k,-.6+k*.17); x.add(k*.2,bell(hz(n)*(1 if k>3 else 2),2,.5),.35,.6-k*.17)
x.add(0,riser(1.1,400,7000),.3); x.add(1.6,boom(1.8,43.6),.55); x.add(1.6,crash(2.2),.3)
T['join']=x.verb(2.6,.5)
x=Track(1.5,loop=False)                        # « Lire l'article » : ça se pose en douceur
x.add(0,riser(.9,350,4500)[::-1],.22)
for p,n in ((0,'A4'),(.5,'F4'),(1,'D4'),(1.75,'A3')): x.add(p,epiano(hz(n),2),.8,(p-.8)*.5); x.add(p,epiano(hz(n)/2,2),.4)
L,R=pad([hz(n) for n in ('D3','A3','F4')],2.6); x.add(0,L,1,-.8); x.add(0,R,1,.8)
T['read']=x.verb(2.2,.4)

# ---------- Export ----------
LEVEL={'sub':-20,'pad':-24.5,'pulse':-21,'tick':-28.5,'bass':-17.5,'beat':-19.5,'hats':-29,'arp':-22,'bells':-21.5,'lead':-21.5,'keys':-22.5,'break':-20,'deep':-17,'finale':-14,'start':-18,'join':-20,'read':-21}
MONO={'sub','pulse','bass','beat','lead','deep','start','break'}
PRE=.1
for k,tr in T.items():
    y=sosfiltfilt(butter(2,28,'high',fs=SR,output='sos'),np.concatenate([tr.x]*3,1) if tr.loop else tr.x,axis=1)
    if tr.loop: y=y[:,tr.n:2*tr.n]
    y*=10**(LEVEL[k]/20)/np.sqrt((y**2).mean()); y=np.tanh(y*.95)/.95; np.save(f'{OUT}/{k}.npy',y)
    f=np.concatenate([y[:,-N(PRE):],y,y[:,:N(PRE*2)]],1) if tr.loop else y
    if k in MONO: f=f.mean(0,keepdims=True)
    f=np.clip(f,-1,1); raw=(f.T*32767).astype('<i2').tobytes(); ch=f.shape[0]
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac',str(ch),'-i','-','-c:a','libmp3lame','-b:a','56k' if ch==1 else '72k','-ar','44100',f'{OUT}/{k}.mp3'],input=raw,check=True)
    print(f'{k:7} {f.shape[1]/SR:5.2f}s crête {np.abs(f).max():.2f} {os.path.getsize(f"{OUT}/{k}.mp3")//1024} Ko')

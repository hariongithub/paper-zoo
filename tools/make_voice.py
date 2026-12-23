"""Records every fixed line in Paper Zoo with the open Kokoro voice model (Apache 2.0).
usage: python make_voice.py segs.json OUTDIR WORKER WORKERS"""
import json,os,re,sys,numpy as np,soundfile as sf,onnxruntime as ort
from kokoro_onnx import Kokoro
VOICE='af_heart'
IPA={ # the model misreads these names
'hanuman':'hˈʌnʊmˌɑːn','chalisa':'tʃɑːlˈiːsɑː','ramayana':'ɹɑːmˈɑːjənə','tulsidas':'tˈʊlsiːdˌɑːs','lakshmana':'lˈʌkʃmənə','lakshman':'lˈʌkʃmən','lakshmi':'lˈʌkʃmiː','jambavan':'dʒˈɑːmbəvˌɑːn','sita':'sˈiːtɑː','rama':'ɹˈɑːmə','ramachandra':'ɹˌɑːmətʃˈʌndɹə','lanka':'lˈʌŋkɑː',
'kavya':'kˈɑːvjɑː','anika':'ˈʌnɪkɑː','amara':'əmˈɑːɹə','saraswati':'sˌʌɹəswˈʌtiː','sarasvati':'sˌʌɹəswˈʌtiː','ganesha':'ɡəneɪʃə','govinda':'ɡoʊvˈɪndə','brahma':'bɹˈɑːmɑː','vishnu':'vˈɪʃnuː','shiva':'ʃˈɪvə','sugriva':'suːɡɹˈiːvə','bharat':'bˈʌɹət','kesari':'kˈeɪsəɹiː','anjani':'ˈʌndʒəniː',
'narada':'nˈɑːɹədə','shesha':'ʃˈeɪʃə','kubera':'kuːbˈeɪɹə','yama':'jˈʌmə','sanaka':'sˈʌnəkə','vibhishana':'vɪbˈiːʃənə','ravana':'ɹˈɑːvənə','nimbu':'nˈɪmbuː','pani':'pˈɑːniː','masala':'məsˈɑːlɑː','chaat':'tʃˈɑːt','osei':'oʊsˈeɪ','priya':'pɹˈiːjə'}
FR={'1/2':'one half','1/4':'one fourth','3/4':'three fourths','1/3':'one third','2/3':'two thirds','1/8':'one eighth'}
ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();TENS='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
num=lambda n:ONES[n] if n<20 else TENS[n//10]+('-'+ONES[n%10] if n%10 else '')
def words(t):
    t=re.sub(r'(\d+)/(\d+)',lambda m:FR.get(m[0],f'{m[1]} over {m[2]}'),t)
    t=re.sub(r'\b(\d{1,2}):(\d\d)\b',lambda m:num(int(m[1]))+(" o'clock" if m[2]=='00' else ' '+('oh '+num(int(m[2])) if m[2][0]=='0' else num(int(m[2])))),t)
    t=re.sub(r'\$(\d+)',lambda m:m[1]+(' dollar' if m[1]=='1' else ' dollars'),t);t=re.sub(r'(\d+)¢',r'\1 cents',t)
    t=re.sub(r'\bMrs\b','Missus',t);t=re.sub(r'\bMr\b','Mister',t);t=re.sub(r'\bDr\b','Doctor',t)
    t=re.sub(r'^(cock-a-doodle-doo|hoo hoo|baa|moo)$',r'\1!',t)
    t=t.replace('“','"').replace('”','"').replace('’',"'")
    if not re.search(r'[.!?]["\']?$',t):t+='.'
    return t[0].upper()+t[1:]
def phon(k,t):
    out=[]                                   # splice in the corrected names
    for part in re.split(r"([A-Za-z]+(?:'s)?)",t) if any(re.search(r'\b'+w+r"\b",t,re.I) for w in IPA) else [None]:
        if part is None:return k.tokenizer.phonemize(t,'en-us')
        out.append(part)
    marks=[];s=''
    for p in out:
        b=re.sub("'s$",'',p).lower()
        if b in IPA:marks.append(IPA[b]+('z' if p.endswith("'s") else ''));s+='Bob'
        else:s+=p
    ph=k.tokenizer.phonemize(s,'en-us');it=iter(marks)
    n=len(re.findall('bˈɑːb|bˌɑːb|bɑːb',ph))
    if n!=len(marks):raise ValueError(f'name splice {t!r} {ph}')
    return re.sub('bˈɑːb|bˌɑːb|bɑːb',lambda m:next(it),ph)
def finish(a):
    a=a.astype(np.float32);w=240;e=np.array([np.sqrt(np.mean(a[i:i+w]**2)) for i in range(0,max(1,len(a)-w),w)]);on=np.where(e>max(.004,e.max()*.02))[0]
    if len(on)==0:return None
    a=a[max(0,on[0]*w-960):min(len(a),(on[-1]+1)*w+2400)].copy();sp=np.sqrt(np.mean(a[np.abs(a)>.01]**2));a*=min(.105/sp,.97/np.abs(a).max())
    f=240;a[:f]*=np.linspace(0,1,f);a[-f*4:]*=np.linspace(1,0,f*4);return np.concatenate([a,np.zeros(1900,np.float32)])
def model(th=1):
    o=ort.SessionOptions();o.intra_op_num_threads=th
    return Kokoro.from_session(ort.InferenceSession('kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),'voices-v1.0.bin')
def record(k,t,path,voice=VOICE):
    a,sr=k.create(phon(k,words(t)),voice=voice,speed=.92,is_phonemes=True);a=finish(a)
    if a is None:raise ValueError('silent '+t)
    tmp=path+'.part';sf.write(tmp,a,sr,format='MP3',subtype='MPEG_LAYER_III',compression_level=.82);os.replace(tmp,path);return len(a)/sr
if __name__=='__main__':
    S=json.load(open(sys.argv[1]));out=sys.argv[2];w,n=int(sys.argv[3]),int(sys.argv[4]);os.makedirs(out,exist_ok=True);k=model()
    S.sort(key=lambda x:len(x[1].split())==1)          # single words last
    log=open(f'log{w}.txt','a')
    for i,(id,t) in enumerate(S):
        p=f'{out}/{id}.mp3'
        if i%n!=w or os.path.exists(p):continue
        try:print(id,round(record(k,t,p),2),len(words(t)),t,sep='\t',file=log,flush=True)
        except Exception as e:print('FAIL',id,t,repr(e),sep='\t',file=log,flush=True)

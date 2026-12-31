import json,urllib.request,base64,sys,os,subprocess
from concurrent.futures import ThreadPoolExecutor
def tts(name,vid,text,model='eleven_v4_turbo',stab=.35,**k):
    d={'text':text,'model_id':model,'language_code':'de','voice_settings':{'stability':stab,'similarity_boost':.75,**k}}
    r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128',json.dumps(d).encode(),{'xi-api-key':'x','content-type':'application/json'})
    try:a=json.load(urllib.request.urlopen(r,timeout=110))
    except urllib.error.HTTPError as e:print(name,e.code,e.read().decode()[:300]);return
    open(f'v/{name}.mp3','wb').write(base64.b64decode(a['audio_base64']));json.dump({'text':text,'al':a['alignment']},open(f'v/{name}.json','w'),ensure_ascii=False)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'v/{name}.mp3','-ac','1','-ar','44100',f'v/{name}.wav'],check=True);print(name,'ok',a['alignment']['character_end_times_seconds'][-1])

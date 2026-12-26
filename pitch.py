import librosa,sys,numpy as np,glob
for f in sys.argv[1:]:
    y,sr=librosa.load(f,sr=16000);p,v,_=librosa.pyin(y,fmin=50,fmax=400,sr=sr,frame_length=1600);p=p[~np.isnan(p)]
    c=librosa.feature.spectral_centroid(y=y,sr=sr).mean();print(f.split('/')[-1],'median',round(np.median(p)),'p10-90',np.percentile(p,[10,90]).round(),'st-range',round(12*np.log2(np.percentile(p,90)/np.percentile(p,10)),1),'centroid',round(c),'len',round(len(y)/sr,2))

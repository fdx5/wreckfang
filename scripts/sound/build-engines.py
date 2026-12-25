"""Build WRECKFANG drivetrain banks from the eleven original sound-design takes.

Run from repo root with Python, scipy, numpy, soundfile and imageio_ffmpeg.
The argument is a JSON array of source paths, kits in race order followed by
tyre slip, wet road and dry road. Only the finished loops ship with the game.
"""
import json
from pathlib import Path
import subprocess
import sys
import imageio_ffmpeg
import numpy as np
import scipy.signal as signal
import soundfile as sf

SR = 32000
N = 2 * SR
OUT = Path("src/engine")
TAU = 2 * np.pi
# Cylinders, cam cycles/s for idle, torque and redline anchors, pipe length
# in metres, left/right bank order and unequal runner offsets (ms).
SPECS = [
    (8, (7, 26, 52), 1.32, "LRLLRLRR", [0,.3,.7,.2,.8,.1,.6,.4]),
    (8, (6, 20, 40), 2.17, "LRRLRLLR", [.3,.8,.5,.1,1.3,.2,.6,1]),
    (8, (9, 34, 65), .94, "LRLRLRLR", [.1,.3,0,.18,.12,.21,0,.15]),
    (10,(17, 55, 106), .59, "LRLRLRLRLR", [.02,.12,.04,.09,0,.1,.04,.08,.03,.1]),
    (3, (11, 33, 67), .80, "LLL", [.2,.65,0]),
    (8, (8, 25, 48), 1.04, "LRLLRLRR", [0,.54,.2,.9,.8,.3,.22,.4]),
    (6, (5, 12, 20), 2.84, "LLLLLL", [.5,.9,.1,1.2,.5,.7]),
    (4, (8, 30, 56), 1.52, "LRLR", [0,1.67,.23,1.97]),
]
# Stable portions of the individual performances and measured base order.
TAKES = [(4.1,10.45),(4.4,10.1),(4.0,42.4),(3.4,76),(3.0,45),(2.95,30.2),(2.4,15),(4.1,43)]
rng = np.random.default_rng(198257)

def unit(x):
    return (x - np.mean(x)) / max(1e-9, np.std(x))

def filterloop(x, cutoff, kind="lowpass", order=2):
    sos = signal.butter(order, cutoff, kind, fs=SR, output='sos')
    return signal.sosfilt(sos,np.r_[x[-4000:],x])[4000:]

def read(path):
    x, rate=sf.read(path,always_2d=True)
    return signal.resample_poly(x.mean(axis=1), SR, rate)

def loop(x, start, ratio=1, length=N):
    # Overlap in playback time. The end continues directly into the head.
    bridge = int(.145*SR)
    indices = start*SR + np.arange(length+bridge)*ratio
    if indices[-1] >= len(x): raise ValueError("Take too short")
    y=np.interp(indices, np.arange(len(x)), x)
    weight=.5-.5*np.cos(np.linspace(0,np.pi,bridge))
    y[:bridge]=y[:bridge]*weight+y[-bridge:]*(1-weight)
    return unit(y[:length])

def combustion(i, cam, closed, idle):
    cylinders, _, pipe, order, delay=SPECS[i]
    pulses=np.zeros((2,N))
    # Four-stroke cycle. Model exhaust travel time, pulse jitter and weak
    # firings on lift. One timebase drives both banks and the intake.
    jitter=(.002 if idle else .00017) * min(1,24/cam)
    for turn in range(cam*2):
        wobble=(.011 if idle else .0014)*np.sin(turn*np.pi/cam*2)/cam
        for j,bank in enumerate(order):
            t=(turn+j/cylinders)/cam + .001*delay[j]+wobble+rng.normal()*jitter
            a=(1+.13*np.cos(1.7*j))*rng.uniform(.86,1.12)
            if closed and i!=6: a*=rng.uniform(.14,1) if rng.random()<.57 else 1.
            if idle: a*=rng.uniform(.4,1.14)
            index=t*SR
            whole=int(np.floor(index))
            fraction=index-whole
            pulses[int(bank=="R"),whole%N] += a*(1-fraction)
            pulses[int(bank=="R"),(whole+1)%N] += a*fraction
    combustion=pulses.sum(axis=0)
    bank=pulses[0]+np.roll(pulses[1],round(SR*pipe*.00054))*(.81 if i in (2,3) else .38)
    cutoff=[1720,1230,2410,4700,2640,2080,880,1980][i]
    roll= .48 if idle else (.63 if closed else 1)
    heat=filterloop(bank,roll*cutoff)
    # Distinct short valve ticks ride the pressure front.
    f=filterloop(combustion, [1900,8400],'bandpass')
    sparkle=unit(f)*(.18 if i==6 else .053)
    # Returning negative pressure waves in the exhaust primary and collector.
    tail=heat.copy()
    for k,v in enumerate([-.51,.36,-.24,.13,.072],1):
        tail+=v*np.roll(heat,round(k*2*pipe/504*SR))
    plenum=filterloop(combustion, min(cutoff*.57,cam*cylinders*1.25+64))
    colour=unit(tail)+unit(plenum)*(.52 if closed else .33)
    for freq,level in [(121/pipe,.44),(270/pipe,.48),(647/pipe,.24),(1190/pipe,.21)]:
        b,a=signal.iirpeak(freq,2.35,SR)
        colour+=level*unit(signal.lfilter(b,a,np.r_[tail[-4000:],tail])[4000:])
    noise=rng.normal(size=N)
    envelope=unit(filterloop(abs(heat),min(800,cam*cylinders+47)))
    air=filterloop(noise,[120,cutoff*1.47],"bandpass")*(.73+.31*envelope)
    # A second, slower pressure response follows individual banks at
    # the collector. Preserve sub-orders instead of only a bright buzz.
    throb=filterloop(pulses[0]+.29*pulses[1], [max(26,cam*.85),max(108,cam*3.12)], "bandpass")
    bass=[.87,.96,.43,.29,.50,.92,.74,.78][i]
    raw=unit(colour)+sparkle+unit(air)*(.18 if closed else .29)+unit(throb)*bass
    return unit(np.tanh(raw*.86))

def build(i,source):
    cyl,anchors,pipe,_,_=SPECS[i]
    start,original=TAKES[i]
    layers=[]
    for k,anchor in enumerate([0,1,2,1,2]):
        cam=anchors[anchor]
        closed=k>=3
        rpm=cam*120
        synth=combustion(i,cam,closed,k==0)
        # Match the strongest measured engine orders, folding octaves for
        # the noise bed instead of pitching short idle loops up sixfold.
        rate=cam/original
        while rate>1.69: rate*=.5
        while rate<.72: rate*=2
        take=loop(source,start+(.25 if closed else 0),rate)
        take=unit(filterloop(take, [35,8100 if not closed else 3200],"bandpass"))
        level=[.53,.36,1.07,.39,.95,.76,.83,.94][i]
        if i==6 and k==0:
            take=loop(source,8.78,1)
        if i==5 and k==0:
            take=loop(source,8.25,1)
        if i in (0,1) and k==0: level=1.65
        if closed: level*=.49
        if i==3: take=unit(filterloop(take,2200))
        mixed=unit(synth+level*take)
        if closed:
            # Compression and pumping under trailing throttle are a much
            # narrower, hollow note than open intake and exhaust.
            pipeNoise=unit(filterloop(rng.normal(size=N),[240/pipe,1350/pipe],"bandpass"))
            mixed=unit(filterloop(mixed,2850 if i==6 else 2150)+pipeNoise*.17)
        mixed=filterloop(mixed,27,"highpass")
        # Preserve peak headroom through the lossy encode.
        layers.append(.91*np.tanh(.365*unit(mixed)))
    return layers

def export(path, layers):
    # 100 ms of periodic material around each loop protects codec edges.
    pad=SR//10
    clips=[]
    for x in layers:
        y=np.r_[x[-pad:],x,x[:pad]]
        fade=np.linspace(0,1,pad//2)
        y[:len(fade)]*=fade
        y[-len(fade):]*=fade[::-1]
        clips.append(y)
    stream=np.concatenate(clips)
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','pipe:0','-map_metadata','-1','-c:a','libmp3lame','-b:a','160k',str(path)],input=stream.astype('<f4').tobytes(),check=True)

if __name__=="__main__":
    paths=json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))
    OUT.mkdir(exist_ok=True)
    for i,path in enumerate(paths[:8]):
        export(OUT/f"bank-{i}.mp3",build(i,read(path)))
    if len(paths)==11:
        export(OUT/"tyres.mp3",[.89*np.tanh(.31*loop(read(p),s)) for p,s in zip(paths[8:],(3,3.8,4))])

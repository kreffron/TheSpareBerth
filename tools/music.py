#!/usr/bin/env python3
"""Evens out and shrinks the music: python3 music.py <folder of originals>. Long pieces fade out at four minutes, except the ending."""
import subprocess,sys,json,glob,os
from concurrent.futures import ThreadPoolExecutor
SRC=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../assets/music')
M=dict(menu='Starfire',candle='EyesInTheVoid',inari='ShadowsAndDust',perpetua='WinterWaltz',casino='Origami',ombra='Incantation',tern='Permafrost',race='ThreeSheetsToTheWind',rest='MemoriesOfStone',secunda='Legacy',chicago='solecism',battle='Juggernaut',final='Simulacra',ending='HymnToTheDawn',phoenix='Phoenix2026',converge='Convergence',aphelion='Aphelion',unravel='Unraveling',hands='WithTheseHands',polka='PumpkinPolka',ana1='Anabasis_I',ana2='Anabasis_II',kata1='Katabasis_I',kata2='Katabasis_II',werest='AndThenWeRest')
def go(kv):
    k,n=kv;f=sorted(glob.glob(f'{SRC}/*{n}.mp3'))[0];d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]));cut=240 if d>262 and k!='ending' else None
    af='loudnorm=I=-20:TP=-2:LRA=14'+(f',afade=t=out:st={cut-9}:d=9' if cut else '')
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',f]+(['-t',str(cut)] if cut else [])+['-af',af,'-ar','44100','-c:a','libmp3lame','-b:a','72k','-joint_stereo','1','-cutoff','14500','-map_metadata','-1','-metadata','artist=Scott Buckley','-metadata','copyright=CC BY 4.0, www.scottbuckley.com.au',f'{OUT}/{k}.mp3'])
with ThreadPoolExecutor(2) as p:list(p.map(go,M.items()))

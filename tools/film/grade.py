"""Glow, gentle vignette and a little grain for the rendered frames. python tools/film/grade.py IN.png OUT [quality]"""
import sys, numpy as np
from PIL import Image, ImageFilter
def grade(src,grain=.006,seed=0):
    im=Image.open(src).convert('RGB'); w,h=im.size; a=np.asarray(im,np.float32)/255; lin=a**2.2; lum=lin.max(2,keepdims=True); hot=np.clip((lum-.42)/.58,0,1)*lin
    s=max(w,h)/960; g=0
    small=Image.fromarray((np.clip(hot,0,1)**.4545*255).astype('uint8')).resize((w//2,h//2),Image.BILINEAR)
    for r,k in((4,.30),(14,.20),(40,.13)): g=g+k*(np.asarray(small.filter(ImageFilter.GaussianBlur(r*s)).resize((w,h),Image.BILINEAR),np.float32)/255)**2.2
    y,x=np.mgrid[0:h,0:w]; v=1-.30*np.clip((((x/w-.5)*1.05)**2+((y/h-.5)*1.0)**2)*2-.12,0,1)[...,None]
    o=1-(1-np.clip(lin,0,1))*(1-np.clip(g,0,1)); o=np.clip(o*v,0,1)**.4545; o=o+np.array([-.006,0,.012])*(1-o)
    if grain: o=o+np.random.default_rng(seed).normal(0,grain,(h,w,1))
    return Image.fromarray((np.clip(o,0,1)*255).astype('uint8'))
if __name__=='__main__': i=grade(sys.argv[1]); i.save(sys.argv[2],quality=int(sys.argv[3]) if len(sys.argv)>3 else 88)

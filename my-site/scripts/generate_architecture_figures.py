"""Build reproducible, publication-style SVGs for public portfolio methods.
Only uses the published paper, public FlightPhase README, the original NFL
notebook's methods, and already published portfolio bench/lighting summaries.
Run: python scripts/generate_architecture_figures.py
"""
from pathlib import Path
import json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, FancyArrowPatch, Circle, Polygon
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/images/portfolio/architecture'
OUT.mkdir(parents=True, exist_ok=True)
PREVIEW = ROOT / '.next' / 'architecture-previews'
PREVIEW.mkdir(parents=True, exist_ok=True)
BG='#191c1f'; FG='#e9eef1'; MUT='#b5c1c8'; GRID='#44515b'
BLUE='#85c6de'; PURPLE='#c7b8f0'; GREEN='#a5d6b3'; GOLD='#e7c086'
plt.rcParams.update({'font.family':'DejaVu Sans', 'font.size':10.5,
    'svg.fonttype':'path','svg.hashsalt':'danny-portfolio-architecture-v1',
    'text.color': FG,'axes.labelcolor':FG,'xtick.color':MUT,'ytick.color':MUT,
    'axes.edgecolor':GRID,'axes.facecolor':BG,'figure.facecolor':BG,
    'mathtext.fontset':'dejavusans', 'axes.titleweight':'normal'})

def canvas(height=3.8):
    fig=plt.figure(figsize=(12,height),facecolor=BG)
    ax=fig.add_axes([.015,.025,.97,.95])
    ax.set(xlim=(0,12),ylim=(0,height)); ax.set_axis_off()
    return fig,ax

def txt(ax,x,y,s,fs=10.5,c=FG,ha='center',va='center',weight='normal',**kw):
    return ax.text(x,y,s,fontsize=fs,ha=ha,va=va,color=c,fontweight=weight,
                   linespacing=1.24,**kw)
def seg(ax,a,b,c=GRID,lw=1.1,ls='-'):
    ax.plot([a[0],b[0]],[a[1],b[1]],color=c,lw=lw,ls=ls,solid_capstyle='round')
def arr(ax,a,b,c=MUT,lw=1.15,ls='-',rad=0):
    ax.add_patch(FancyArrowPatch(a,b,arrowstyle='-|>',mutation_scale=11,
       color=c,lw=lw,linestyle=ls,shrinkA=0,shrinkB=0,
       connectionstyle=f'arc3,rad={rad}',zorder=3))
def route(ax,points,c=MUT,lw=1.15,ls='-'):
    for a,b in zip(points[:-2],points[1:-1]): seg(ax,a,b,c,lw,ls)
    arr(ax,points[-2],points[-1],c,lw,ls)
def rect(ax,x,y,w,h,c=BLUE,fill=False,ls='-',lw=1.05):
    ax.add_patch(Rectangle((x,y),w,h,edgecolor=c,
        facecolor=(*matplotlib.colors.to_rgb(c),.08) if fill else 'none',
        lw=lw,ls=ls,zorder=2))
def block(ax,x,y,w,h,title,sub='',c=BLUE):
    rect(ax,x,y,w,h,c,True)
    txt(ax,x+w/2,y+h*(.65 if sub else .5),title,11,c,weight='normal')
    if sub: txt(ax,x+w/2,y+h*.25,sub,9.4,MUT)
def panel(ax,x,y,letter,title):
    txt(ax,x,y,letter,12,FG,ha='left',weight='bold')
    txt(ax,x+.3,y,title,11.6,FG,ha='left',weight='normal')
def stack(ax,x,y,rows=5,cols=3,c=BLUE,dx=.13,dy=.13):
    for i in range(rows):
        for j in range(cols):
            rect(ax,x+j*dx,y+i*dy,dx*.83,dy*.83,c,True,lw=.75)
def mlp(ax,x,y,w,h,c=PURPLE):
    for i in range(6):
        bx=x+i*w/6
        rect(ax,bx,y+.07,.12,h-.14,c,True,lw=1)
        if i < 5: seg(ax,(bx+.12,y+h/2),(bx+w/6,y+h/2),c,.85)
    for i in range(5):
        left=x+i*w/6+.06; right=x+(i+1)*w/6+.06
        arr(ax,(left,y+h-.06),(right,y+h-.06),c,.8,rad=-.65)
def tree(ax,x,y,s=.5,c=PURPLE):
    pts=[(x,y),(x-s*.43,y-s*.48),(x+s*.43,y-s*.48),
         (x-s*.63,y-s*.92),(x-s*.22,y-s*.92),(x+s*.22,y-s*.92),(x+s*.63,y-s*.92)]
    for a,b in [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)]:seg(ax,pts[a],pts[b],c,.75)
    for i,(a,b) in enumerate(pts):
        ax.add_patch(Circle((a,b),s*.075,ec=c,fc=BG if i<3 else c,lw=.8,zorder=3))
def cells(ax,x,y,count=4,c=PURPLE,step=.43,sz=.31):
    for i in range(count):
        p=x+step*i
        rect(ax,p,y,sz,sz,c,True)
        txt(ax,p+sz/2,y+sz/2,'h',9,c)
        if i<count-1:arr(ax,(p+sz,y+sz/2),(p+step,y+sz/2),c,.75)
def save(fig,name):
    fig.savefig(OUT/f'{name}.svg',format='svg',facecolor=BG,
        metadata={'Date':None,'Creator':'Matplotlib | reproducible portfolio methods'})
    # Matplotlib writes trailing spaces in SVG path attributes; normalize for Git.
    svg=OUT/f'{name}.svg'
    svg.write_text('\n'.join(line.rstrip() for line in svg.read_text(encoding='utf-8').splitlines())+'\n', encoding='utf-8')
    fig.savefig(PREVIEW/f'{name}.png',dpi=115,facecolor=BG)
    plt.close(fig)

def climate():
    fig,ax=canvas(4.0)
    panel(ax,.12,3.72,'a','Probabilistic emulator: one-day transition')
    # state vector with two physically meaningful blocks
    x=.7; y=1.74; h=1.08
    rect(ax,x,y,.34,h,BLUE,True)
    rect(ax,x,y,.34,.36,MUT,True)
    for k in range(1,9):seg(ax,(x,y+k*h/9),(x+.34,y+k*h/9),BLUE if k>3 else MUT,.55)
    txt(ax,x+.17,y-.25,r'$X_t\in\mathbb{R}^{75}$',11.5)
    txt(ax,x+.17,y-.55,r'$\Psi_t$ (50), $U_t$ (25)',9.5,MUT)
    arr(ax,(1.08,2.20),(1.78,2.20),BLUE)
    mlp(ax,1.9,1.67,1.55,1.03)
    txt(ax,2.62,1.37,'Residual encoder',11.2,PURPLE,weight='normal')
    txt(ax,2.62,1.06,'6 layers × 1024 · ReLU',9.4,MUT)
    # posterior heads, stochastic sampling
    seg(ax,(3.32,2.20),(3.57,2.20),PURPLE)
    route(ax,[(3.57,2.20),(3.57,2.55),(3.83,2.55)],PURPLE)
    route(ax,[(3.57,2.20),(3.57,1.85),(3.83,1.85)],PURPLE)
    block(ax,3.83,2.30,.85,.48,r'$\mu_t$',c=PURPLE)
    block(ax,3.83,1.60,.85,.48,r'$\log\sigma_t^2$',c=PURPLE)
    route(ax,[(4.68,2.54),(4.94,2.54),(4.94,2.20),(5.13,2.20)],PURPLE)
    route(ax,[(4.68,1.84),(4.94,1.84),(4.94,2.20),(5.13,2.20)],PURPLE)
    ax.add_patch(Circle((5.36,2.20),.22,ec=PURPLE,fc=BG,lw=1.2,zorder=4))
    txt(ax,5.36,2.20,r'$z$',13,PURPLE,zorder=5)
    txt(ax,4.25,1.29,'32D each',9.7,MUT)
    txt(ax,5.36,1.62,r'$z=\mu+\sigma\odot\epsilon$',10.5,PURPLE)
    txt(ax,5.36,1.33,r'$\epsilon\sim\mathcal{N}(0,I)$',9.7,MUT)
    arr(ax,(5.59,2.20),(6.44,2.20),PURPLE)
    # exact conditioning shortcut, visually explicit
    route(ax,[(.87,2.82),(.87,3.29),(6.68,3.29),(6.68,2.45)],BLUE,1.4,'--')
    txt(ax,3.88,3.4,r'Explicit conditioning: $\Psi_t\in\mathbb{R}^{50}$ only',11,BLUE,
        va='bottom',weight='normal')
    ax.add_patch(Circle((6.68,2.20),.23,ec=BLUE,fc=BG,lw=1.2,zorder=4))
    txt(ax,6.68,2.20,'⊕',17,BLUE,zorder=5)
    txt(ax,6.68,1.57,'Concatenate',10.7,BLUE)
    txt(ax,6.68,1.27,r'$[z;\Psi_t]\in\mathbb{R}^{82}$',11.2,MUT)
    arr(ax,(6.92,2.20),(7.43,2.20),BLUE)
    mlp(ax,7.58,1.67,1.8,1.03)
    txt(ax,8.45,1.37,'Residual decoder',11.2,PURPLE,weight='normal')
    txt(ax,8.45,1.06,'6 layers × 1024 · ReLU',9.4,MUT)
    arr(ax,(9.24,2.20),(10.13,2.20),GREEN)
    rect(ax,10.2,1.74,.34,1.08,GREEN,True)
    for k in range(1,9):seg(ax,(10.2,1.74+k*1.08/9),(10.54,1.74+k*1.08/9),GREEN,.6)
    txt(ax,10.94,2.22,r'$\hat X_{t+1}$',14,GREEN,ha='left',weight='normal')
    txt(ax,10.38,1.34,'75D predictive sample',10.3,GREEN)
    txt(ax,10.38,1.06,'Δt = 1 simulated day',9.4,MUT)
    seg(ax,(.12,.71),(11.87,.71),GRID,.8)
    txt(ax,.18,.35,'Training:',10.1,FG,ha='left',weight='normal')
    txt(ax,1.14,.35,r'$\mathcal{L}=\mathcal{L}_{\mathrm{Huber}}+\beta\,D_{\mathrm{KL}}(q_\phi\Vert p)$',11.5,PURPLE,ha='left')
    txt(ax,11.76,.35,'Latent mean → PCA (separate analysis)',10.1,MUT,ha='right')
    save(fig,'climate')

def combine():
    fig,ax=canvas(4.4)
    panel(ax,.12,4.15,'a','Chronological split and fold-local preprocessing')
    panel(ax,6.17,4.15,'b','Model comparison and untouched holdout')
    # collection
    stack(ax,.29,1.96,7,4,BLUE,.15,.13)
    txt(ax,.63,1.70,'5,340 rows',11.5,BLUE,weight='normal')
    txt(ax,.63,1.36,'8 tests + position',9.5,MUT)
    arr(ax,(.92,2.42),(1.45,2.42),BLUE)
    block(ax,1.45,2.13,1.18,.59,'Split by year',c=BLUE)
    # dev and test separate
    route(ax,[(2.63,2.42),(2.88,2.42),(2.88,3.12),(3.16,3.12)],BLUE)
    route(ax,[(2.63,2.42),(2.88,2.42),(2.88,.65),(3.16,.65)],GREEN,1.15,'--')
    rect(ax,3.04,1.45,5.94,2.57,GRID,False,'--',1)
    txt(ax,3.22,3.79,'DEVELOPMENT ONLY  ·  4,499 rows through 2020',9.7,BLUE,ha='left',weight='normal')
    block(ax,3.17,2.82,1.57,.62,'Numeric','median → scaling',PURPLE)
    block(ax,3.17,1.88,1.57,.62,'Position','mode → one-hot',PURPLE)
    seg(ax,(2.88,3.12),(3.00,3.12),BLUE)
    route(ax,[(3.00,3.12),(3.00,2.19),(3.17,2.19)],BLUE)
    route(ax,[(4.74,3.13),(5.05,3.13),(5.05,2.65),(5.24,2.65)],PURPLE)
    route(ax,[(4.74,2.19),(5.05,2.19),(5.05,2.65),(5.24,2.65)],PURPLE)
    ax.add_patch(Circle((5.43,2.65),.18,ec=PURPLE,fc=BG,lw=1.15))
    txt(ax,5.43,2.65,'⊕',14,PURPLE)
    # classification branches
    route(ax,[(5.61,2.65),(5.88,2.65),(5.88,3.34),(6.14,3.34)],PURPLE)
    arr(ax,(5.61,2.65),(6.14,2.65),PURPLE)
    route(ax,[(5.61,2.65),(5.88,2.65),(5.88,1.91),(6.14,1.91)],PURPLE)
    for title,sub,yy in [('Logistic regression','C tuned',3.10),
                         ('Decision tree','depth / leaves',2.40),
                         ('Random forest','200 trees',1.70)]:
        block(ax,6.14,yy,1.65,.52,title,sub,PURPLE)
    for yy in [3.36,2.66,1.96]:route(ax,[(7.79,yy),(8.00,yy),(8.00,2.65),(8.15,2.65)],PURPLE,.9)
    txt(ax,8.47,2.81,'4 time',10.7,PURPLE,weight='normal')
    txt(ax,8.47,2.58,'folds',10.7,PURPLE)
    txt(ax,8.47,2.23,'CV AUC',9.6,MUT)
    route(ax,[(8.79,2.65),(9.24,2.65),(9.24,2.81),(9.46,2.81)],PURPLE)
    block(ax,9.46,2.48,2.32,.67,'Refit tuned models','fit on development',PURPLE)
    block(ax,3.17,.35,2.50,.60,'Holdout: 2022–2025','841 rows; 2021 excluded',GREEN)
    route(ax,[(5.67,.65),(9.23,.65),(9.23,1.40),(9.46,1.40)],GREEN,1.25,'--')
    arr(ax,(10.62,2.48),(10.62,1.80),GREEN)
    block(ax,9.46,.98,2.32,.82,'Held-out ROC / F1','P(rounds 1–3)',GREEN)
    txt(ax,10.61,.66,'Logistic 0.608 · Forest 0.651',10.2,GREEN,weight='normal')
    txt(ax,10.61,.38,'Observed holdout AUC',9.2,MUT)
    save(fig,'combine')

def flightphase():
    fig,ax=canvas(4.2)
    panel(ax,.10,3.97,'a','Within-season encoding (shared weights)')
    panel(ax,6.62,3.97,'b','Across-season encoding and event head')
    for yy,lbl in [(2.87,'Season 1'),(1.55,'Season K')]:
        txt(ax,.13,yy+.51,lbl,10.6,BLUE,ha='left',weight='normal')
        # time series representations: feature channels, not synthetic marks
        stack(ax,.18,yy-.20,3,7,BLUE,.125,.12)
        txt(ax,.61,yy-.48,'32 × 3',9.8,MUT)
        arr(ax,(1.12,yy),(1.42,yy),BLUE)
        cells(ax,1.46,yy-.15,4,PURPLE,.46,.31)
        txt(ax,2.28,yy-.45,'LSTM 1',10.1,PURPLE)
        arr(ax,(3.15,yy),(3.50,yy),PURPLE)
        rect(ax,3.50,yy-.24,.24,.48,PURPLE,True)
        txt(ax,3.62,yy-.46,'hₖ',10.7,PURPLE)
        arr(ax,(3.74,yy),(4.30,yy),PURPLE)
        ax.add_patch(Circle((4.5,yy),.18,ec=BLUE,fc=BG,lw=1.1))
        txt(ax,4.5,yy,'⊕',14,BLUE)
        route(ax,[(4.5,yy+.43),(4.5,yy+.18)],BLUE,.95)
        txt(ax,4.5,yy+.56,'Indoor / outdoor',9.6,BLUE)
        arr(ax,(4.68,yy),(5.0,yy),BLUE)
        rect(ax,5.0,yy-.24,.27,.48,BLUE,True)
    txt(ax,2.29,2.18,'⋮',15,MUT)
    txt(ax,3.61,2.18,'⋮',15,MUT); txt(ax,5.14,2.18,'⋮',15,MUT)
    route(ax,[(5.27,2.87),(5.61,2.87),(5.61,2.20),(6.17,2.20)],BLUE)
    route(ax,[(5.27,1.55),(5.61,1.55),(5.61,2.20),(6.17,2.20)],BLUE)
    rect(ax,6.18,1.65,2.33,1.34,PURPLE,False,'--')
    cells(ax,6.41,2.06,4,PURPLE,.48,.34)
    txt(ax,7.35,2.72,'LSTM 2',12,PURPLE,weight='normal')
    txt(ax,7.35,1.86,'sequence of up to 4 seasons',9.4,MUT)
    arr(ax,(8.52,2.22),(8.85,2.22),PURPLE)
    rect(ax,8.85,1.99,.30,.46,PURPLE,True)
    txt(ax,9.00,1.68,'Family\nembedding',9.1,MUT)
    # per event head
    route(ax,[(9.15,2.22),(9.43,2.22),(9.43,3.0),(9.69,3.0)],PURPLE)
    arr(ax,(9.15,2.22),(9.69,2.22),PURPLE)
    route(ax,[(9.15,2.22),(9.43,2.22),(9.43,1.46),(9.69,1.46)],PURPLE)
    for yy,title in [(2.75,'Head 1'),(1.96,'Head e'),(1.22,'Head n')]:
        block(ax,9.69,yy,1.03,.48,title,c=PURPLE)
    arr(ax,(10.72,2.20),(11.03,2.20),GREEN)
    txt(ax,11.46,2.45,r'$\hat z_e$',12,GREEN,weight='normal')
    txt(ax,11.46,2.17,'→ native',9.9,GREEN)
    txt(ax,11.46,1.95,'units',9.9,GREEN)
    seg(ax,(.1,.78),(11.87,.78),GRID,.8)
    txt(ax,.13,.45,'Input tensor: K × L × 3',10.7,BLUE,ha='left',weight='normal')
    txt(ax,4.14,.45,'value · day gap · wind',10.3,MUT)
    txt(ax,11.83,.45,'Target: next comparable-season peak',10.7,GREEN,ha='right',weight='normal')
    save(fig,'flightphase')

def skinio():
    fig,ax=canvas(4.15)
    panel(ax,.1,3.89,'a','Two assessment pathways')
    panel(ax,7.50,3.89,'b','Regional lighting measurement (actual data)')
    # camera capture schematic, not an invented image
    rect(ax,.35,1.52,1.11,1.62,BLUE,True)
    rect(ax,.47,1.82,.87,1.01,BLUE,False,lw=.85)
    rect(ax,.68,1.98,.45,.69,BLUE,False,'--',.9)
    for i in range(1,6):seg(ax,(.68,1.98+i*.69/6),(1.13,1.98+i*.69/6),BLUE,.6)
    txt(ax,.9,1.27,'Mobile capture',11.1,BLUE,weight='normal')
    txt(ax,.9,1.03,'RGB image / ROI',9.6,MUT)
    route(ax,[(1.46,2.32),(1.83,2.32),(1.83,3.00),(2.22,3.00)],PURPLE)
    route(ax,[(1.46,2.32),(1.83,2.32),(1.83,1.43),(2.22,1.43)],BLUE)
    block(ax,2.22,2.65,1.63,.73,'VLM','capture quality',PURPLE)
    arr(ax,(3.85,3.01),(4.19,3.01),PURPLE)
    block(ax,4.19,2.65,1.83,.73,'Local feedback','lighting / retake guidance',PURPLE)
    block(ax,2.22,1.08,1.63,.74,'Manual skin ROI','linear RGB luminance',BLUE)
    arr(ax,(3.85,1.45),(4.19,1.45),BLUE)
    block(ax,4.19,1.08,1.83,.74,'Spatial diagnostics','6 transects × 12 bins',BLUE)
    route(ax,[(6.02,3.01),(6.26,3.01),(6.26,2.21),(6.48,2.21)],PURPLE)
    route(ax,[(6.02,1.45),(6.26,1.45),(6.26,2.21),(6.48,2.21)],BLUE)
    txt(ax,6.91,2.45,'Compare',11.2,GREEN,weight='normal')
    txt(ax,6.96,2.17,'localized',9.8,MUT)
    txt(ax,6.96,1.93,'feedback',9.8,MUT)
    # chart from already-published source
    data=json.loads((ROOT/'public/data/portfolio/lighting-forearm-analysis.json').read_text())['globalSummary']
    chart=fig.add_axes([.667,.255,.29,.495],facecolor=BG)
    x=(np.arange(12)+.5)/12*100
    chart.plot(x,data['profile'],color=BLUE,lw=1.8,marker='o',ms=3.7)
    chart.grid(axis='y',color=GRID,lw=.65,alpha=.7)
    chart.set(xlim=(0,100),ylim=(0,35),xlabel='Position across region (%)',ylabel='Relative luminance (%)')
    chart.set_xticks([0,25,50,75,100]); chart.set_yticks([0,10,20,30])
    chart.tick_params(labelsize=9,length=3)
    for side in ('top','right'):chart.spines[side].set_visible(False)
    txt(ax,9.98,.20,'P95 / P05 = 3.56×     CV = 35.5%',10.7,BLUE,weight='normal')
    txt(ax,.14,.39,'VLM internals are not displayed; evaluation objective, not a deployed model.',9.9,MUT,ha='left')
    save(fig,'skinio')

def popid():
    fig,ax=canvas(4.25)
    panel(ax,.1,3.97,'a','Original 8 × 8 depth capture')
    panel(ax,4.16,3.97,'b','Least-squares depth plane')
    panel(ax,8.45,3.97,'c','Residuals')
    src=json.loads((ROOT/'src/components/portfolio/tof-bench-captures.json').read_text())['samples'][0]
    depth=np.array([np.nan if x is None else x for x in src['depths']],float).reshape(8,8)
    xx,yy=np.meshgrid(np.arange(8)-3.5,np.arange(8)-3.5)
    valid=np.isfinite(depth); a,b,c=src['fit']; fit=a*xx+b*yy+c; res=(depth-fit)[valid]
    cmap=plt.get_cmap('cividis').copy(); cmap.set_bad('#30383f')
    grid=fig.add_axes([.05,.17,.22,.67])
    im=grid.imshow(depth,cmap=cmap,interpolation='nearest')
    grid.set_xticks([0,3,7],['1','4','8']);grid.set_yticks([0,3,7],['1','4','8'])
    grid.set_xlabel('Column');grid.set_ylabel('Row');grid.tick_params(labelsize=9)
    grid.set_xticks(np.arange(-.5,8,1),minor=True);grid.set_yticks(np.arange(-.5,8,1),minor=True)
    grid.grid(which='minor',color=BG,lw=.6);grid.tick_params(which='minor',bottom=False,left=False)
    cb=fig.colorbar(im,ax=grid,fraction=.047,pad=.04);cb.ax.tick_params(labelsize=8);cb.set_label('Depth (mm)',fontsize=9)

    p=fig.add_axes([.353,.14,.30,.68],projection='3d')
    p.plot_surface(xx,yy,fit,color=BLUE,alpha=.22,edgecolor=BLUE,linewidth=.38)
    p.scatter(xx[valid],yy[valid],depth[valid],c=GOLD,s=11,depthshade=False,edgecolor=BG,linewidth=.3)
    p.set(xlabel='x index',ylabel='y index',zlabel='Depth (mm)')
    p.tick_params(labelsize=8,length=2,pad=0);p.view_init(elev=24,azim=-57)
    for axis in (p.xaxis,p.yaxis,p.zaxis):
        axis.pane.fill=False;axis.pane.set_edgecolor(GRID)
        axis._axinfo['grid']['color']=GRID
        axis.label.set_fontsize(9)
    p.set_box_aspect((1,1,.72))

    hist=fig.add_axes([.73,.20,.24,.55])
    bins=np.linspace(-np.max(np.abs(res)),np.max(np.abs(res)),12)
    hist.hist(res,bins=bins,color=BLUE,edgecolor=BG,linewidth=.6)
    hist.axvline(0,color=GOLD,lw=1.3,ls='--');hist.grid(axis='y',color=GRID,alpha=.6,lw=.6)
    hist.set(xlabel='Measured − fitted depth (mm)',ylabel='Zones')
    hist.tick_params(labelsize=9,length=3)
    for side in ('top','right'):hist.spines[side].set_visible(False)
    txt(ax,1.73,.30,'47 / 64 valid zones; blanks = invalid',10.0,BLUE,weight='normal')
    txt(ax,6.03,.30,r'$d=ax+by+c$ (grid coordinates)',10.4,BLUE)
    txt(ax,10.36,.17,f"Residual RMSE = {src['rmse']:.1f} mm",10.3,GREEN,weight='normal')
    save(fig,'popid')

def xlab():
    fig,ax=canvas(3.5)
    panel(ax,.12,3.27,'a','Public high-level geospatial analysis workflow')
    # abstract acquisition bands, no invented satellite imagery
    for i in range(4):
        rect(ax,.35+.10*i,1.90+.12*i,.85,.58,BLUE,True,lw=.85)
    txt(ax,.95,1.57,'Multispectral',11.2,BLUE,weight='normal')
    txt(ax,.95,1.29,'optical bands',9.7,MUT)
    for i in range(3):
        rect(ax,2.0+.1*i,1.90+.12*i,.85,.58,GOLD,True,lw=.85)
    txt(ax,2.52,1.57,'SAR',11.2,GOLD,weight='normal')
    txt(ax,2.52,1.29,'radar observations',9.7,MUT)
    route(ax,[(1.5,2.62),(1.71,2.62),(1.71,2.92),(3.23,2.92),(3.23,2.0),(3.55,2.0)],BLUE)
    route(ax,[(2.96,2.34),(3.23,2.34),(3.23,2.0),(3.55,2.0)],GOLD)
    block(ax,3.55,1.59,1.67,.82,'Geospatial ETL','prepare / combine',BLUE)
    arr(ax,(5.22,2.00),(5.72,2.00),BLUE)
    # representation stage; no unsupported model dimensions
    stack(ax,5.83,1.73,4,5,PURPLE,.14,.13)
    arr(ax,(6.57,2.00),(6.95,2.00),PURPLE)
    stack(ax,7.0,1.82,3,3,PURPLE,.14,.13)
    txt(ax,6.68,1.38,'Representation learning',11.1,PURPLE,weight='normal')
    txt(ax,6.68,1.10,'Computer vision · PyTorch',9.6,MUT)
    arr(ax,(7.48,2.00),(8.25,2.00),PURPLE)
    block(ax,8.25,1.59,1.69,.82,'Labeled validation','detection assessment',GREEN)
    arr(ax,(9.94,2.00),(10.25,2.00),GREEN)
    txt(ax,11.04,2.20,'Infrastructure',10.8,GREEN,weight='normal')
    txt(ax,11.04,1.95,'research',10.8,GREEN,weight='normal')
    seg(ax,(.12,.7),(11.86,.7),GRID,.8)
    txt(ax,.15,.36,'Conceptual workflow only; detailed imagery, model internals, and findings remain private.',10.2,MUT,ha='left')
    save(fig,'xlab')

for draw in (climate,combine,flightphase,skinio,popid,xlab):
    draw()
print('Rendered six reproducible SVG figures.')

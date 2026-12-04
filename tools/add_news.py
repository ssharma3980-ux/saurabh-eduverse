"""Add/replace one day of current affairs in data/news.js.
Usage: python3 tools/add_news.py day.json [months.json]   (use - for day.json to only add months)"""
import json,sys,re,hashlib,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p=os.path.join(root,'data','news.js')
days=[];months={}
if os.path.exists(p):
    s=open(p,encoding='utf8').read()
    m=re.search(r'window\.NEWS_DAYS=(.*?);\n',s,re.S);days=json.loads(m.group(1))
    m2=re.search(r'window\.NEWS_MONTHS=(.*?);\n',s,re.S)
    if m2:months=json.loads(m2.group(1))
if len(sys.argv)>2:months.update(json.load(open(sys.argv[2],encoding='utf8')))
new=json.load(open(sys.argv[1],encoding='utf8')) if sys.argv[1]!='-' else None
if new:
  assert re.match(r'^\d{4}-\d{2}-\d{2}$',new['date']) and 5<=len(new['items'])<=15
  for it in new['items']:
    assert it['cat'] and it['title'] and it['sum'] and it['src'] and all(x['u'].startswith('http') for x in it['src'])
  days=[d for d in days if d['date']!=new['date']]+[new]
days.sort(key=lambda d:d['date'],reverse=True)
body='/* Saurabh Eduverse – Current Affairs (auto-updated daily) */\nwindow.NEWS_DAYS='+json.dumps(days,ensure_ascii=False)+';\nwindow.NEWS_MONTHS='+json.dumps(months,ensure_ascii=False)+';\n'
open(p,'w',encoding='utf8').write(body)
h=hashlib.md5(body.encode()).hexdigest()[:8]
ip=os.path.join(root,'index.html');s=open(ip,encoding='utf8').read()
s=re.sub(r'data/news\.js\?v=[0-9a-f]+','data/news.js?v='+h,s);open(ip,'w',encoding='utf8').write(s)
sw=os.path.join(root,'sw.js');t=open(sw,encoding='utf8').read()
t=re.sub(r"eduverse-v(\d+)",lambda m:'eduverse-v'+str(int(m.group(1))+1),t,count=1);open(sw,'w',encoding='utf8').write(t)
print('days:',len(days),'months:',len(months),'hash',h)

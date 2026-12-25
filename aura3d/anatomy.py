"""Builds the small organ models that AURA's 3D lessons show.

The full anatomy atlas (lab/bio/models, 75 MB) is too heavy for a phone, so this picks the parts one lesson needs,
joins them into named groups, reduces the triangles and packs each organ into one small file in web/models.

    pip install numpy fast-simplification
    python anatomy.py            # every organ
    python anatomy.py heart eye  # only these

File layout: uint32 length of the JSON header, the header (padded with spaces to a multiple of 4), then for every group
int16 x,y,z positions (padded to 4 bytes) and uint16 triangle indices (padded to 4 bytes).
Sources and licences (both CC BY 4.0) are in lab/bio/ATTRIBUTION.md and are shown under each model.
"""
import base64, gzip, json, re, struct, sys
from functools import lru_cache
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
ATLAS = HERE.parent / 'lab' / 'bio' / 'models'
OUT = HERE / 'web' / 'models'
LIVER_MOVE = np.array([-.012, .072, .075])    # the male atlas has no whole liver, so the female one is moved to its place
SIZE = 4.0          # the longest side of a packed organ, in scene units

BOWEL_S, BOWEL_L = r'^(jejunum|ileum|distal part of ileum)$', r'(colon|caecum|ileocecal|appendix)'
# organ: (atlas, {group: (regex on part names, triangles to keep, optional system)})
ORGANS = {
    'heart': ('female', {
        'rv': (r'^heart right ventricle$', 2400), 'lv': (r'^heart left ventricle$', 2000), 'septum': (r'^interventricular septum$', 900),
        'ra': (r'^right cardiac atrium$', 1500), 'la': (r'^left cardiac atrium$', 1500),
        'aorta': (r'(arch of aorta|ascending aorta|brachiocephalic|left subclavian|left common carotid)', 2600),
        'pa': (r'^(pulmonary trunk|left pulmonary artery|right pulmonary artery)$', 1800),
        'pv': (r'pulmonary vein$', 1500), 'vc': (r'^(superior|inferior) vena cava$', 1500, 'venous'),
        'valves': (r'^(aortic|pulmonary|mitral|tricuspid) valve$', 1600),
        'coronary': (r'(coronary artery|left marginal artery|descending branch of left coronary|marginal branch of right)', 1400),
    }),
    'lungs': ('female', {
        'left': (r'^(superior lingular bronchop|inferior lingular bronchop|left .*bronchopulmonary segment|left lung hilus)', 3200),
        'right': (r'^(right .*bronchopulmonary segment|right lung hilus)', 3600),
        'trachea': (r'^(trachea|carina of trachea|trachea cartilage|cricoid cartilage|thyroid cartilage)$', 2600),
        'bronchi': (r'(main bronchus|lobar bronchus|segmental bronchus|lingular bronchus)$', 5200),
    }),
    'digestion': ('male', {
        'oesophagus': (r'^esophagus$', 320), 'stomach': (r'^stomach$', 1500), 'pancreas': (r'^pancreas$', 900),
        'gallbladder': (r'^(gallbladder|cystic duct|common hepatic duct)$', 700), 'small': (r'(jejunum|ileum|duodenum)$', 6500),
        'large': (r'(colon|ileocecal junction|appendix)$', 3600), 'rectum': (r'^rectum$', 600), 'tongue': (r'^tongue$', 400),
        'glands': (r'(sublingual|submandibular) gland$', 500), 'liver': (r'^capsule of the liver$', 1800, 'liver'),
    }),
    'brain': ('male', {
        'frontal': (r'(frontal gyrus|orbital gyrus|precentral gyrus|straight gyrus|gyrus rectus)', 6500),
        'parietal': (r'(postcentral gyrus|angular gyrus|supramarginal|parietal lobule|precuneus)', 4600),
        'temporal': (r'(temporal gyrus|fusiform|parahippocampal)', 3600), 'occipital': (r'(occipital lobe|cuneus$|lingual gyrus)', 2600),
        'cerebellum': (r'^cerebellum$', 3200), 'stem': (r'^(pons|medulla oblongata|midbrain)$', 2400), 'callosum': (r'^corpus callosum$', 900),
    }),
    'kidney': ('female', {
        'cortex': (r'^(outer cortex of kidney|renal column)$', 4200, None, 'one'), 'pyramids': (r'^renal (pyramid|papilla)$', 3200, None, 'one'),
        'calyces': (r'^(minor calyx|major calyx|renal pelvis)$', 2600, None, 'one'), 'ureter': (r'^(left|right) ureter$', 700, None, 'one'),
        'artery': (r'^left renal artery$', 700, None, 'one'), 'vein': (r'^left renal vein$', 700, None, 'one'),
    }),
    'urinary': ('female', {
        'kidneys': (r'^kidney capsule$', 2400), 'ureters': (r'^(left|right) ureter$', 1500),
        'bladder': (r'(fundus of urinary bladder|trigone|bladder neck)', 1800), 'artery': (r'renal artery$', 900), 'vein': (r'renal vein$', 900),
    }),
    'skeleton': ('male', {
        'skull': (r'^((left |right )?(frontal|parietal|temporal|zygomatic|nasal|lacrimal|palatine) bone|occipital bone|sphenoid bone|ethmoid( bone)?|vomer|maxilla|(left|right) maxilla|mandible)$', 5200),
        'spine': (r'(vertebra|^atlas$|^axis$|^sacrum$|coccyx|(cervical|thoracic|lumbar))', 7000, 'skeletal'),
        'ribs': (r'( rib$|sternum|manubrium|xiphoid|costal cartilage)', 5200), 'shoulder': (r'(clavicle|scapula)$', 1800),
        'arms': (r'(humerus|radius|ulna)$', 1700), 'pelvis': (r'hip bone$', 1500), 'legs': (r'(femur|tibia|fibula|patella)$', 2000),
        'hands': (r'(metacarpal|phalanx of .*(finger|thumb|hand)|scaphoid|lunate|triquetr|pisiform|trapez|capitate|hamate)', 3600),
        'feet': (r'(metatarsal|phalanx of .*toe|talus|calcaneus|navicular|cuboid|cuneiform)', 3600),
    }),
    'arm': ('male', {
        'bones': (r'^right (humerus|scapula|clavicle)$', 2600), 'forearm': (r'^right (radius|ulna)$', 900),
        'biceps': (r'^(long|short) head of right biceps brachii$', 1700), 'triceps': (r'^(long|lateral|medial) head of right triceps brachii$', 1700),
    }),
    'eye': ('female', {
        'sclera': (r'^right sclera$', 1800), 'cornea': (r'^right cornea$', 800), 'iris': (r'^right iris$', 1300), 'lens': (r'^right lens$', 700),
        'retina': (r'^right retina$', 1600), 'choroid': (r'^right choroid$', 1200), 'nerve': (r'^right optic nerve$', 900),
        'ligament': (r'^suspensory ligament of right lens$', 1400), 'ciliary': (r'^right ciliary body$', 1000),
    }),
    'male': ('male', {
        'testes': (r'testis$', 400), 'epididymis': (r'epididymis$', 560), 'ducts': (r'deferent duct$', 1500), 'vesicles': (r'seminal vesicle$', 800),
        'prostate': (r'^prostate$', 420), 'bladder': (r'^urinary bladder$', 250), 'urethra': (r'^urethra$', 520),
    }),
    'body': ('female', {
        'brain': (r'(gyrus|lobule|precuneus|cuneus|occipital pole|temporal pole|cerebellum|allen_.*(gyrus|lobule|cerebellum))', 3600, 'nervous'),
        'cord': (r'spinal cord', 1200), 'lungs': (r'bronchopulmonary segment$', 2600), 'airway': (r'^(trachea|left main bronchus|right main bronchus)$', 500),
        'heart': (r'^(heart (left|right) ventricle|(left|right) cardiac atrium)$', 1400), 'vessels': (r'(aorta|vena cava)$', 1200),
        'liver': (r'^(capsule of the liver|diaphragmatic surface of liver)$', 1400), 'small': (BOWEL_S, 3000), 'large': (BOWEL_L, 2200),
        'kidneys': (r'^kidney capsule$', 1100), 'bladder': (r'^fundus of urinary bladder$', 700),
    }),
}


# long vessels are cut to the part near the organ: (organ, group): lowest and highest y kept, in metres of the atlas
CROP = {('heart', 'vc'): (1.150, 1.345), ('heart', 'aorta'): (0, 1.352), ('kidney', 'ureter'): (0.93, 2)}


@lru_cache
def atlas(sex):
    s = (ATLAS / sex / 'atlas.js').read_text()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


@lru_cache(maxsize=None)
def chunk(sex, n):
    return gzip.decompress(base64.b64decode((ATLAS / sex / f'c{n}.js').read_bytes().split(b'"')[1]))


def mesh(sex, p):
    d = chunk(sex, p['chunk'])
    v = np.frombuffer(d, '<f4', p['vertexCount'] * 3, p['positions']).reshape(-1, 3)
    return v.astype('f8'), np.frombuffer(d, '<u4', p['indexCount'], p['indices']).reshape(-1, 3).astype('i8')


def weld(v, f):
    """Joins vertices that sit on the same spot, so the surface stays closed while it is reduced."""
    _, first, back = np.unique(np.round(v, 5), axis=0, return_index=True, return_inverse=True)
    f = back.reshape(-1)[f]
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    used, f = np.unique(f, return_inverse=True)
    return v[first][used], f.reshape(-1, 3)


def reduce(v, f, keep):
    if len(f) <= keep:
        return v, f
    import fast_simplification
    v, f = fast_simplification.simplify(v.astype('f4'), f.astype('i4'), target_count=keep, agg=4)
    return v.astype('f8'), f.astype('i8')


def pick(sex, rule):
    want, system, side = re.compile(rule[0], re.I), rule[2] if len(rule) > 2 else None, len(rule) > 3
    for p in atlas(sex)['parts']:
        name = p['name'] if p['name'] != '-' else p['id']
        if not want.search(name) or (system and p['system'] != system):
            continue
        if side and p['bounds'][0][0] + p['bounds'][1][0] < 0:      # only the kidney on one side
            continue
        yield p


def build(name):
    sex, groups = ORGANS[name]
    got, sources = {}, {sex}
    for g, rule in groups.items():
        vs, fs, n = [], [], 0
        borrow = len(rule) > 2 and rule[2] == 'liver'
        for p in pick('female' if borrow else sex, rule[:2] if borrow else rule):
            v, f = mesh('female' if borrow else sex, p)
            if borrow:
                v = v + LIVER_MOVE
                sources.add('female')
            low, high = CROP.get((name, g), (-9, 9))
            f = f[((v[f][:, :, 1] > low) & (v[f][:, :, 1] < high)).all(1)]
            vs.append(v), fs.append(f + n)
            n += len(v)
        if not vs:
            raise SystemExit(f'{name}/{g}: no part matches {rule[0]}')
        got[g] = reduce(*weld(np.concatenate(vs), np.concatenate(fs)), rule[1])
    lo = np.min([v.min(0) for v, _ in got.values()], 0)
    hi = np.max([v.max(0) for v, _ in got.values()], 0)
    mid, k = (lo + hi) / 2, SIZE / (hi - lo).max()
    head, body = {'organ': name, 'scale': SIZE / 65534, 'source': sorted(sources), 'groups': []}, b''
    pad = lambda b: b + b'\0' * (-len(b) % 4)
    for g, (v, f) in got.items():
        assert len(v) < 65536, (name, g, len(v))
        q = np.round((v - mid) * k / SIZE * 65534).astype('<i2')
        head['groups'].append({'n': g, 'v': len(v), 'i': len(f) * 3, 'at': len(body),
                               'box': [[round(float(x), 3) for x in e] for e in ((v.min(0) - mid) * k, (v.max(0) - mid) * k)]})
        body += pad(q.tobytes()) + pad(f.astype('<u2').tobytes())
    h = json.dumps(head, separators=(',', ':')).encode()
    h += b' ' * (-len(h) % 4)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{name}.bin').write_bytes(struct.pack('<I', len(h)) + h + body)
    print(f"{name:10} {len(h) + len(body):8} bytes", {g['n']: g['i'] // 3 for g in head['groups']})
    return head


if __name__ == '__main__':
    for n in sys.argv[1:] or ORGANS:
        build(n)

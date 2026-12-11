"""Produce a deterministic, renamed, hint-free derivative of the captured WOFF."""
import argparse
import hashlib
import io
import json
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
import fontTools

assert fontTools.__version__ == '4.66.1', 'Reproduction requires FontTools 4.66.1'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', type=Path, required=True, help='Unchanged captured bold WOFF')
parser.add_argument('--output', type=Path, required=True, help='Output RewindSans-Bold.woff')
parser.add_argument('--license', type=Path, required=True, help='Unchanged Adobe-1.038-LICENSE.txt')
args = parser.parse_args()
SOURCE = args.source
OUTPUT = args.output
ROOT = OUTPUT.parent
ROOT.mkdir(parents=True, exist_ok=True)
SOURCE_HASH = '5b7c477cf0c224f554604e06c47f6d5eef4f153e7b14ae35a9439b790d07e32c'
ATTRIBUTION = ('Rewind Sans Bold is a modified, unhinted derivative of the February 27, 2015 '
               'captured Source Sans Pro 1.038 webfont by Adobe Systems Incorporated and Paul D. Hunt. '
               'Modification by the Rewind project: remove TrueType hint programs and rename the font; '
               'retain original outlines, character mapping, glyph order, advances and kerning. '
               'Original SHA-256: ' + SOURCE_HASH + '. Licensed under SIL Open Font License 1.1.')

assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == SOURCE_HASH

def transformed_bytes():
    font = TTFont(SOURCE, recalcTimestamp=False)
    assert font.flavor == 'woff'
    font['glyf'].removeHinting()
    for tag in ['fpgm', 'prep', 'cvt ']:
        if tag in font:
            del font[tag]
    # These flags describe deleted instructions, not outline geometry or layout.
    font['head'].flags &= ~0x14
    for field in ['maxTwilightPoints', 'maxStorage', 'maxFunctionDefs', 'maxInstructionDefs',
                  'maxStackElements', 'maxSizeOfInstructions']:
        setattr(font['maxp'], field, 0)
    font['maxp'].maxZones = 1
    replacements = {
        0: "Copyright 2010, 2012 Adobe Systems Incorporated (http://www.adobe.com/), with Reserved Font Name 'Source'. All Rights Reserved.",
        1: 'Rewind Sans',
        3: 'RewindSans-Bold;unhinted;' + SOURCE_HASH,
        4: 'Rewind Sans Bold',
        5: 'Version 1.038; Rewind unhinted derivative 1',
        6: 'RewindSans-Bold',
        10: ATTRIBUTION,
        16: 'Rewind Sans',
        17: 'Bold',
        18: 'Rewind Sans Bold',
        21: 'Rewind Sans',
        22: 'Bold',
    }
    names = font['name']
    identity_platforms = {(n.platformID, n.platEncID, n.langID) for n in names.names if n.nameID == 1}
    for record in list(names.names):
        if record.nameID in replacements:
            names.setName(replacements[record.nameID], record.nameID,
                          record.platformID, record.platEncID, record.langID)
    for platform_id, encoding_id, language_id in sorted(identity_platforms):
        names.setName(ATTRIBUTION, 10, platform_id, encoding_id, language_id)
    result = io.BytesIO()
    font.save(result, reorderTables=False)
    return result.getvalue()

first = transformed_bytes()
second = transformed_bytes()
assert first == second, 'Transformation is not byte deterministic'
OUTPUT.write_bytes(first)

original = TTFont(SOURCE, recalcTimestamp=False)
derived = TTFont(OUTPUT, recalcTimestamp=False)
order = original.getGlyphOrder()
assert order == derived.getGlyphOrder()
assert original.getBestCmap() == derived.getBestCmap()
assert original['hmtx'].metrics == derived['hmtx'].metrics
assert original['kern'].compile(original) == derived['kern'].compile(derived)
original_set, derived_set = original.getGlyphSet(), derived.getGlyphSet()
for name in order:
    left, right = DecomposingRecordingPen(original_set), DecomposingRecordingPen(derived_set)
    original_set[name].draw(left)
    derived_set[name].draw(right)
    assert left.value == right.value, 'Outline changed: ' + name
    assert not getattr(derived['glyf'][name], 'program', None) or not derived['glyf'][name].program.getBytecode()

changed_tables = [tag for tag in original.keys() if tag != 'GlyphOrder' and tag in derived and
                  original.getTableData(tag) != derived.getTableData(tag)]
removed_tables = [tag for tag in original.keys() if tag not in derived]
unchanged_tables = [tag for tag in original.keys() if tag != 'GlyphOrder' and tag in derived and
                    original.getTableData(tag) == derived.getTableData(tag)]
assert set(changed_tables) <= {'head', 'maxp', 'glyf', 'loca', 'name'}
assert set(removed_tables) == {'fpgm', 'prep', 'cvt '}
for tag in ['cmap', 'hmtx', 'kern', 'OS/2', 'hhea', 'gasp', 'post', 'FFTM']:
    assert tag in unchanged_tables, 'Unexpected table change: ' + tag

def field_changes(tag):
    left, right = original[tag].__dict__, derived[tag].__dict__
    return {key: {'original': value, 'derived': right.get(key)} for key, value in left.items()
            if not key.startswith('_') and value != right.get(key)}

license_bytes = args.license.read_bytes()
assert hashlib.sha256(license_bytes).hexdigest() == 'cb30d3086a8b3ce0b9e3690bf48d6620402b61160bc658076f95180ccd9e9dae'
(ROOT / 'Adobe-1.038-LICENSE.txt').write_bytes(license_bytes)
(ROOT / 'MODIFICATION.txt').write_text(
    "Copyright 2010, 2012 Adobe Systems Incorporated (http://www.adobe.com/), with Reserved Font Name 'Source'. All Rights Reserved.\n\n"
    + ATTRIBUTION + '\n\n'
    + 'The preserved source WOFF is unchanged. This 2026 derivative retains its WOFF container and all layout data and outline geometry. '
      'It removes TrueType hint programs, resets their flags and instruction limits, and renames the modified font to Rewind Sans / RewindSans-Bold. '
      'FontTools recalculates checksums and glyph offsets. The original copyright/license remain embedded and the unchanged license accompanies this file.\n\n'
    + 'The captured name ID 0 contains the malformed text "Straight l". Its replacement restores the original Adobe copyright statement '
      'from the unchanged embedded name ID 13/license; this repairs attribution metadata without changing preserved source bytes.\n\n'
    + 'Reproduce with Python and FontTools 4.66.1 using derive.py. FontTools is a reproduction dependency only; '
      'archive compilation can copy the resulting hash-pinned WOFF without a Python or frontend runtime dependency.\n', encoding='utf8')
notes = {
    'classification': '2026 rendering adaptation derived from unchanged captured February 27, 2015 WOFF; not original historical font bytes',
    'source': str(SOURCE), 'sourceSha256': SOURCE_HASH,
    'output': str(OUTPUT), 'sha256': hashlib.sha256(first).hexdigest(), 'bytes': len(first),
    'fontToolsVersion': fontTools.__version__, 'container': derived.flavor,
    'deterministicTwoBuilds': first == second,
    'glyphs': len(order), 'mappedCodepoints': len(original.getBestCmap()),
    'proof': {'allGlyphOrderPreserved': True, 'allOutlinesPreserved': True,
              'allAdvancesAndBearingsPreserved': True, 'cmapBytesPreserved': True,
              'kernBytesPreserved': True, 'allGlyphHintProgramsRemoved': True},
    'changedTables': changed_tables, 'removedTables': removed_tables,
    'byteIdenticalTables': unchanged_tables,
    'headChanges': field_changes('head'), 'maxpChanges': field_changes('maxp'),
    'changedNameIds': [0, 1, 3, 4, 5, 6, 10],
    'retainedAttributionNameIds': [7, 8, 9, 11, 13, 14],
    'copyrightMetadataRepair': 'Captured name ID 0 is malformed "Straight l" in both Mac and Windows records; restored original Adobe copyright from unchanged embedded name ID 13/license.',
    'identityRenaming': 'All existing platform/language records for identity name IDs 1, 3, 4, 6, 16, 17, 18, 21, 22 are handled; optional IDs absent in the captured source are not added.',
    'license': {'file': 'Adobe-1.038-LICENSE.txt', 'sha256': hashlib.sha256(license_bytes).hexdigest(),
                'name': 'SIL Open Font License 1.1', 'reservedFontName': 'Source',
                'family': 'Rewind Sans', 'postScriptName': 'RewindSans-Bold'},
    'attribution': ATTRIBUTION,
    'notice': 'MODIFICATION.txt',
    'dependencyScope': 'FontTools 4.66.1 for optional reproduction only; archive build can copy the hash-pinned derivative',
    'reproduction': {'script': Path(__file__).name, 'fontToolsVersion': '4.66.1',
                     'arguments': ['--source', str(SOURCE), '--output', str(OUTPUT), '--license', str(args.license)],
                     'timestampRecalculation': False},
    'limits': 'Hint-free rasterization differs from a historical browser. This preserves the captured font layout and geometry while removing its present-day Windows rendering defect. No extra OTF ligatures or Unicode coverage are imported.',
}
notes['files'] = [{'file': path.name, 'bytes': len(path.read_bytes()),
                  'sha256': hashlib.sha256(path.read_bytes()).hexdigest()}
                 for path in [OUTPUT, ROOT / 'MODIFICATION.txt', ROOT / 'Adobe-1.038-LICENSE.txt', Path(__file__)]]
(ROOT / 'derivation.json').write_text(json.dumps(notes, indent=2) + '\n', encoding='utf8')
print(json.dumps(notes))

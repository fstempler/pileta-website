import { mkdirSync, existsSync, renameSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const folder = 'public/fonts'
mkdirSync(folder, { recursive: true })
const sources = {
  'Panchang-500':
    '//cdn.fontshare.com/wf/Z5KCEKMKCYG2OFAP5OBR4DMMOYKQBRXQ/NFSR6S2MRU5B3J5SXWNYS2EENMBHMQXY/65ZDTMKIAVM2PL6JQQLSB6Y2ZDSVPZ52.woff2',
  'Panchang-600':
    '//cdn.fontshare.com/wf/VFK4WJ2ASLGVJIGPTOYHEAIT3DW643RW/6EOQ664MDO34ATBE2MF2I4O67G7EU7JM/5CZKGRVOJ2H4RNXBVGN3P4FD5ZWCYM54.woff2',
  'Panchang-700':
    '//cdn.fontshare.com/wf/47WQXPVBB5FZSBSKG7EM3GTGOVFM5BBT/ODED7M7ROA7KYKTD3MYSN4KKO6JVXBQE/EE3DYKUPHF3W5SWXFO53CRP5KMNTTNTH.woff2',
  'Roundo-400':
    '//cdn.fontshare.com/wf/U2WCOTLND2HQV2ULWYIDRI2M6NL36ENE/E3D5WEVXPGTWYSMZ4PPC2QQJ6PWPBAB6/TKDKVV533PJFHTPALHLWYWKVIT6IG6AD.woff2',
  'Roundo-500':
    '//cdn.fontshare.com/wf/EA637L4BIXB6O4MML2VOERWRQRJTV5JG/5WN5KIABABGBSH6P6F4H6MI4TYM5DSR3/F3PKOKZGKRKQJ4TVZHC35VVZNVO6G5U6.woff2',
  'Roundo-600':
    '//cdn.fontshare.com/wf/5X6EXGMDFEMG55FJQNEB43YX6JZ4F2M6/OLCOJ2EA5TYY45PFJRIHCTSERNKWJ44F/A5Y3H4CLF6CEJ4Q7GRBFAXPQ7TLYAONM.woff2',
  'Roundo-700':
    '//cdn.fontshare.com/wf/FE6LFMIMV2EZQMC5ONCXSAK5QYWEOHP4/SDYEVNAIXEHBYASCAGCXKYAUD3B5IK6S/V4PHQ63ODHAFH7T7R7RJRLEOHETBHSLX.woff2',
}
const curl = (...args) =>
  execFileSync('curl', ['--retry', '2', '-fsSL', ...args], { encoding: 'utf8' })
for (const [name, url] of Object.entries(sources)) {
  const path = folder + '/' + name + '.woff2'
  if (existsSync(path)) continue
  curl('https:' + url, '-o', path + '.tmp')
  if (readFileSync(path + '.tmp').toString('ascii', 0, 4) !== 'wOF2')
    throw Error('Archivo inválido: ' + name)
  renameSync(path + '.tmp', path)
}

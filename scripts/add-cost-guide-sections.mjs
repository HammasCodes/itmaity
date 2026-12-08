import fs from 'node:fs';

const file = 'src/data/blog.ts';
let text = fs.readFileSync(file, 'utf8');
let applied = 0;

// 1. CCTV cost guide: add a per-camera and storage section after the AMC section.
const amcAnchor = `      {
        heading: 'Maintenance and AMC',
        paragraphs: [
          'A CCTV system needs cleaning, checking and storage management. Lenses collect dust, cables move, storage fills and recordings fail quietly. Maintenance can be a visit schedule, an AMC or a call-out arrangement.',
          'Keep maintenance separate when you compare quotes. A low installation price with no maintenance plan is not the same as a slightly higher price with two checks a year and a named support route.',
        ],
      },`;

const perCamera = `${amcAnchor}
      {
        heading: 'The per-camera figure and the storage calculator',
        paragraphs: [
          'Owners often ask for a per-camera price. It only means something once the camera type, the recorder channels, the cable run and the retention days are fixed. A dome camera and an IP camera do not cost the same, and on a difficult site the cable can cost more than the camera.',
          'Storage is the other variable. The recorder drive is sized from the number of cameras, the resolution and the days you want to keep. A calculator gives an estimate, not a guarantee, because the bitrate and the scene both change the result. We size the drive from the actual camera settings and the retention you ask for.',
        ],
      },`;

if (text.includes(amcAnchor) && !text.includes("heading: 'The per-camera figure and the storage calculator'")) {
  text = text.replace(amcAnchor, perCamera);
  applied += 1;
} else {
  console.log('CCTV section: already present or anchor changed');
}

// 2. Website cost guide: add the maintenance-cost sentence.
const oldMaint = 'Ask what a content change costs, how backups are kept and who is called if the site goes down. A launch without a support route is only half the project.';
const newMaint = 'Ask what a content change costs, how backups are kept and who is called if the site goes down. A launch without a support route is only half the project. Website maintenance is usually a monthly or yearly cost, and the figure depends on the platform, the update routine and how often the content changes.';

if (text.includes(oldMaint) && !text.includes('Website maintenance is usually a monthly or yearly cost')) {
  text = text.replace(oldMaint, newMaint);
  applied += 1;
} else {
  console.log('Website maintenance sentence: already present or anchor changed');
}

fs.writeFileSync(file, text);
console.log('applied', applied, 'edits');

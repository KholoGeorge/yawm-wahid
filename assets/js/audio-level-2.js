/* Audio config for Level 2. Paths follow the same pattern as Level 1.
   Until the MP3s exist at these paths, play buttons do nothing (the
   catch() in main.js swallows the rejection). Record one file, drop it
   in, refresh — the button for that section lights up. */
window.YW_AUDIO_LEVEL2 = {
  full:  '/assets/audio/level2/02-full.mp3',
  order: ['night','fajr','wudu','prayer','morning','dhuhr','test','asr','maghrib','isha','muhasaba'],
  files: {
    night:    '/assets/audio/level2/02-01-night.mp3',
    fajr:     '/assets/audio/level2/02-02-fajr.mp3',
    wudu:     '/assets/audio/level2/02-03-wudu.mp3',
    prayer:   '/assets/audio/level2/02-04-prayer.mp3',
    morning:  '/assets/audio/level2/02-05-morning.mp3',
    dhuhr:    '/assets/audio/level2/02-06-dhuhr.mp3',
    test:     '/assets/audio/level2/02-07-test.mp3',
    asr:      '/assets/audio/level2/02-08-asr.mp3',
    maghrib:  '/assets/audio/level2/02-09-maghrib.mp3',
    isha:     '/assets/audio/level2/02-10-isha.mp3',
    muhasaba: '/assets/audio/level2/02-11-muhasaba.mp3'
  }
};

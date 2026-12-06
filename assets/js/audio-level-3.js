/* Level 3 audio config.
   IMPORTANT naming note: your current main.js §13 reads window.YW_AUDIO_LEVEL1
   as the active config variable. To avoid modifying main.js, this file
   populates BOTH YW_AUDIO_LEVEL1 and YW_AUDIO_LEVEL3 with the same object,
   so the audio player works without touching main.js and the future-proof
   name is already present. If you later refactor main.js to detect level
   from the URL, you can drop the YW_AUDIO_LEVEL1 alias.

(function () {
  var cfg = {
    full:  '/assets/audio/level3/03-full.mp3',
    order: ['night','fajr','wudu','prayer','morning','dhuhr','test','asr','maghrib','isha','muhasaba'],
    files: {
      night:    '/assets/audio/level3/03-01-night.mp3',
      fajr:     '/assets/audio/level3/03-02-fajr.mp3',
      wudu:     '/assets/audio/level3/03-03-wudu.mp3',
      prayer:   '/assets/audio/level3/03-04-prayer.mp3',
      morning:  '/assets/audio/level3/03-05-morning.mp3',
      dhuhr:    '/assets/audio/level3/03-06-dhuhr.mp3',
      test:     '/assets/audio/level3/03-07-test.mp3',
      asr:      '/assets/audio/level3/03-08-asr.mp3',
      maghrib:  '/assets/audio/level3/03-09-maghrib.mp3',
      isha:     '/assets/audio/level3/03-10-isha.mp3',
      muhasaba: '/assets/audio/level3/03-11-muhasaba.mp3'
    }
  };
  window.YW_AUDIO_LEVEL1 = cfg;
  window.YW_AUDIO_LEVEL3 = cfg;
})();

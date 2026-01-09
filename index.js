const ffmpeg = require('fluent-ffmpeg');

const streamUrl = "rtmp://a.rtmp.youtube.com/live2/";
const streamKey = "YOUR_STREAM_KEY_HERE"; // YouTube Studio se copy karein

ffmpeg('video.mp4')
  .inputOptions(['-re', '-stream_loop -1']) // -1 matlab infinite loop
  .outputOptions([
    '-c:v libx264', 
    '-preset veryfast', 
    '-b:v 2500k', 
    '-maxrate 2500k', 
    '-bufsize 5000k', 
    '-pix_fmt yuv420p', 
    '-g 50', 
    '-c:a aac', 
    '-b:a 128k', 
    '-f flv'
  ])
  .on('start', () => console.log('Stream Started!'))
  .on('error', (err) => console.error('Error: ' + err.message))
  .save(streamUrl + streamKey);


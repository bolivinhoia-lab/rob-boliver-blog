import { YoutubeTranscript } from 'youtube-transcript';

const videoUrl = 'https://www.youtube.com/watch?v=H9TQn5O7i0g';

YoutubeTranscript.fetchTranscript(videoUrl)
  .then(transcript => {
    console.log(JSON.stringify(transcript, null, 2));
  })
  .catch(err => {
    console.error('Error fetching transcript:', err);
    process.exit(1);
  });

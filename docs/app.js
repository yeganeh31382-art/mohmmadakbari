// رفتارهای ساده: مطمئن شویم تنها یک صوت در هر لحظه پخش باشد
document.addEventListener('DOMContentLoaded', () => {
  const audios = Array.from(document.querySelectorAll('audio'));
  audios.forEach(a => {
    a.addEventListener('play', () => {
      audios.forEach(other => {
        if (other !== a && !other.paused) other.pause();
      });
    });
  });
});

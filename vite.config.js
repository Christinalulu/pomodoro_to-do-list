import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  root: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        createTask: 'pages/createTask.html',
        pomodoro: 'pages/pomodoro.html'
      }
    }
  }
});

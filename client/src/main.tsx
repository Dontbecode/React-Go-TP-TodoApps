// Import React dari library 'react' untuk menggunakan fitur React seperti JSX
import React from 'react';
// Import ReactDOM dari 'react-dom/client' untuk melakukan render aplikasi React ke DOM
import ReactDOM from 'react-dom/client';
// Import komponen utama App dari file App.tsx
import App from './App';
// Import MantineProvider dari library @mantine/core untuk membungkus aplikasi dengan tema Mantine
import { MantineProvider } from '@mantine/core';
// Import file CSS dari Mantine untuk styling komponen Mantine
import '@mantine/core/styles.css';

// Membuat root React pada elemen dengan id 'root' di file index.html, lalu render aplikasi React di dalamnya
ReactDOM.createRoot(document.getElementById('root')!).render(
  // Membungkus aplikasi dengan React.StrictMode untuk membantu mendeteksi masalah pada development
  <React.StrictMode>
    {/* Membungkus aplikasi dengan MantineProvider agar semua komponen bisa menggunakan tema Mantine */}
    <MantineProvider defaultColorScheme="light">
      {/* Render komponen utama aplikasi */}
      <App />
    </MantineProvider>
  </React.StrictMode>
);

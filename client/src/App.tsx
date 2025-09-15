// Import hook useSWR dari library swr, digunakan untuk fetching data dan revalidasi otomatis
import useSWR from "swr";
// Import beberapa komponen UI dari mantine/core untuk membangun tampilan aplikasi
import { Box, Container, List, ThemeIcon, Title } from '@mantine/core';
// Import file CSS untuk styling aplikasi
import './App.css'
// Import komponen AddTodo yang digunakan untuk menambah todo baru
import AddTodo from './components/AddTodo'
// Import icon dari octicons-react untuk menampilkan icon checklist
import { CheckCircleFillIcon } from '@primer/octicons-react';

// Mendefinisikan interface (tipe data) Todo agar data todo konsisten
export interface Todo {
  id: number;      // id unik untuk setiap todo
  title: string;   // judul todo
  body: string;    // deskripsi todo
  done: boolean;   // status apakah todo sudah selesai atau belum
}

// Mendefinisikan alamat endpoint backend API
export const ENDPOINT = 'http://localhost:4000';

// Fungsi fetcher untuk mengambil data dari API, digunakan oleh useSWR
const fetcher = (url: string) => 
  fetch(`${ENDPOINT}/${url}`).then((r) => r.json());

// Komponen utama aplikasi
function App(){
  // Menggunakan useSWR untuk fetch data todo dari endpoint 'api/todos'
  // data: berisi array todo, mutate: fungsi untuk refresh data
  const {data, mutate} = useSWR<Todo[]>('api/todos', fetcher);

  // Fungsi async untuk menandai todo sebagai selesai (done)
  async function markTodoAdDone(id: number){
    // Kirim request PATCH ke endpoint /api/todos/:id/done
    const updated = await fetch(`${ENDPOINT}/api/todos/${id}/done`, {
      method: "PATCH",
    }).then((r) => r.json());

    // Update data todo di UI dengan data terbaru dari server
    mutate(updated);
  }
  
  // Render tampilan aplikasi
  return (
    // Container untuk membungkus seluruh isi aplikasi, dengan lebar sedang dan padding vertikal ekstra besar
    <Container size="sm" py="xl">
      {/* Judul aplikasi, posisi tengah */}
      <Title order={1} mb="lg" ta="center">Todo App</Title>
      {/* Box untuk membungkus daftar todo dan form tambah todo */}
      <Box mt="xl"
        style={{
          padding: "2rem",         // padding dalam box
          width: "100%",           // lebar penuh
          maxWidth: "40rem",       // lebar maksimal 40rem
          margin: "0 auto",        // posisi tengah secara horizontal
        }}
      >
        {/* List untuk menampilkan daftar todo */}
        <List spacing="sm" size="sm" mb={12} center>
         {/* Mapping data todo, setiap todo jadi satu List.Item */}
         {data?.map((todo) => {
           return (
             // List.Item: satu baris todo, klik untuk menandai selesai
             <List.Item 
               onClick={() => markTodoAdDone(todo.id)} // klik item untuk update status done
               key={`todo_List__${todo.id}`}            // key unik untuk setiap item
               icon={
                 // Icon checklist, warna hijau jika done, abu-abu jika belum
                 todo.done ? (
                   <ThemeIcon color="teal"  size={24} radius="xl">
                     <CheckCircleFillIcon size={20} />
                   </ThemeIcon>
                 ) : (
                   <ThemeIcon color="gray"  size={24} radius="xl">
                     <CheckCircleFillIcon size={20} />
                   </ThemeIcon>
                 )
               }
             >
               {/* Menampilkan judul todo */}
               {todo.title}
             </List.Item>
           )
         })}
        </List>
        
        {/* Komponen AddTodo untuk menambah todo baru, mutate dikirim agar bisa refresh data setelah tambah */}
        <AddTodo mutate={mutate}/>
      </Box>
    </Container>
  );
}

// Export komponen App sebagai default, agar bisa digunakan di file lain
export default App

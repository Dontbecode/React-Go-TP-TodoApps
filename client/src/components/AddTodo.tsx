// Import React dan useState dari library react, digunakan untuk membuat komponen dan state lokal
import React, { useState } from 'react'
// Import useForm dari mantine/form, digunakan untuk mengelola dan memvalidasi form
import { useForm } from '@mantine/form';
// Import komponen Modal, Button, Group, TextInput, dan Textarea dari mantine/core untuk UI
import { Modal, Button, Group, TextInput, Textarea } from '@mantine/core';
// Import ENDPOINT dari file App, berisi URL backend API
import { ENDPOINT } from '../App';
// Import tipe data Todo dari App, untuk type checking data todo
import type { Todo } from '../App';
// Import KeyedMutator dari swr, digunakan untuk fungsi mutate (refresh data)
import type { KeyedMutator } from 'swr';

// Komponen AddTodo menerima props mutate untuk me-refresh data todo setelah menambah data baru
function AddTodo({ mutate }: { mutate: KeyedMutator<Todo[]> }) {
    // State open untuk mengatur apakah modal terbuka atau tertutup
    const [open, setOpen] = useState(false);

    // Membuat form dengan initialValues dan validasi sederhana
    const form = useForm({
        initialValues: {
            title: "", // nilai awal field title kosong
            body: "",  // nilai awal field body kosong
        },
        validate: {
            // Validasi title: tidak boleh kosong
            title: (value) => value.trim().length === 0 ? 'Judul tidak boleh kosong' : null,
            // Validasi body: tidak boleh kosong
            body: (value) => value.trim().length === 0 ? 'Deskripsi tidak boleh kosong' : null,
        },
    });

    // Fungsi async untuk membuat todo baru
    async function createTodo(values: { title: string, body: string }) {
        // Kirim request POST ke endpoint /api/todos dengan data dari form
        await fetch(`${ENDPOINT}/api/todos`, {
            method: "POST", // method HTTP POST
            headers: {
                "Content-Type": "application/json", // tipe konten JSON
            },
            body: JSON.stringify(values), // data form diubah ke JSON
        });

        // Panggil mutate() tanpa parameter untuk me-refresh data todo dari server
        mutate();
        // Reset form ke nilai awal
        form.reset();
        // Tutup modal setelah todo berhasil dibuat
        setOpen(false);
    }

    // Render UI komponen
    return (
        <>
            {/* Modal untuk form tambah todo */}
            <Modal
                opened={open} // modal terbuka jika open = true
                onClose={() => setOpen(false)} // tutup modal jika diklik close
                title="Create Todo" // judul modal
            >
                {/* Form tambah todo */}
                <form
                    onSubmit={form.onSubmit((values) => {
                        createTodo(values); // saat submit, panggil createTodo dengan data form
                    })}
                >
                    {/* Input judul todo */}
                    <TextInput
                        label="Title" // label input
                        placeholder="Enter todo title" // placeholder input
                        {...form.getInputProps('title')} // binding ke form state dan validasi
                        mb="md" // margin bawah medium
                    />
                    {/* Input deskripsi todo */}
                    <Textarea
                        label="Body" // label textarea
                        placeholder="Enter todo description" // placeholder textarea
                        {...form.getInputProps('body')} // binding ke form state dan validasi
                        mb="md" // margin bawah medium
                    />
                    {/* Tombol submit di pojok kanan bawah modal */}
                    <Group justify="flex-end">
                        <Button type="submit">Create Todo</Button>
                    </Group>
                </form>
            </Modal>

            {/* Tombol untuk membuka modal tambah todo */}
            <Group justify="center" mt="md">
                <Button
                    fullWidth // tombol memenuhi lebar parent
                    style={{ marginBottom: 12 }} // margin bawah 12px
                    onClick={() => setOpen(true)} // buka modal saat tombol diklik
                >
                    Add Todo
                </Button>
            </Group>
        </>
    );
}

// Export komponen AddTodo agar bisa digunakan di file lain
export default AddTodo